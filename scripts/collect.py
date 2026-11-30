#!/usr/bin/env python3
"""Recolecta NVD, CISA KEV, EPSS, SSVC y señales de exploit público y genera data.json."""
import json, time, urllib.request, urllib.parse, urllib.error, gzip, csv, io, datetime, sys, os, re
from concurrent.futures import ThreadPoolExecutor

OUT = sys.argv[1] if len(sys.argv) > 1 else "data.json"
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cache")
os.makedirs(CACHE, exist_ok=True)
UA = {"User-Agent": "vicarius-vuln-panorama/0.1"}
NVD_KEY = os.environ.get("NVD_API_KEY", "").strip()
USE_CACHE = os.environ.get("USE_CACHE") == "1"
NOW = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0)
YEAR = NOW.year
PERIOD_DAYS = 30
log = lambda *a: print(time.strftime("%H:%M:%S"), *a, flush=True)
stats = {"nvd": 0, "errors": []}


def get(url, tries=5, pause=0, binary=False, timeout=120, headers=None):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=dict(UA, **(headers or {})))
            with urllib.request.urlopen(req, timeout=timeout) as r:
                data = r.read()
            if pause:
                time.sleep(pause)
            return data if binary else data.decode("utf-8", "replace")
        except Exception as e:  # noqa
            wait = 8 + i * 12
            log("  retry", i + 1, str(e)[:80], "->", wait, "s")
            time.sleep(wait)
    raise RuntimeError("fallo " + url)


def nvd(params, endpoint="cves"):
    url = f"https://services.nvd.nist.gov/rest/json/{endpoint}/2.0?" + params
    stats["nvd"] += 1
    return json.loads(get(url, pause=0.8 if NVD_KEY else 6.5, timeout=180, headers={"apiKey": NVD_KEY} if NVD_KEY else None))


def cached(name, fn):
    p = os.path.join(CACHE, name)
    if USE_CACHE and os.path.exists(p):
        return json.load(open(p))
    v = fn()
    json.dump(v, open(p, "w"))
    return v


def cvss_of(cve):
    m = cve.get("metrics", {})
    for key in ("cvssMetricV31", "cvssMetricV40", "cvssMetricV30", "cvssMetricV2"):
        arr = m.get(key) or []
        if not arr:
            continue
        arr = sorted(arr, key=lambda x: 0 if x.get("type") == "Primary" else 1)
        d = arr[0].get("cvssData", {})
        sev = d.get("baseSeverity") or arr[0].get("baseSeverity") or ""
        return d.get("baseScore"), sev.upper()
    return None, ""


def desc_of(cve, lang, n=150):
    for d in cve.get("descriptions", []):
        if d.get("lang") == lang:
            t = " ".join(d.get("value", "").split())
            return t if len(t) <= n else t[: n - 1].rstrip() + "…"
    return ""


def cpe_of(cve):
    for cfg in cve.get("configurations", []) or []:
        for node in cfg.get("nodes", []):
            for m in node.get("cpeMatch", []):
                if m.get("vulnerable"):
                    p = m.get("criteria", "").split(":")
                    if len(p) > 4:
                        return p[3], p[4]
    return "", ""


# ---------- A. KEV
log("KEV")
kev_raw = json.loads(get("https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json"))
kev = {v["cveID"]: v for v in kev_raw["vulnerabilities"]}
log("  KEV entradas", len(kev), "catalogo", kev_raw.get("catalogVersion"))

# ---------- B. NVD conteo por mes
log("NVD por mes")
def month_counts():
    out = {}
    for m in range(1, NOW.month + 1):
        last = (datetime.date(YEAR + (m == 12), (m % 12) + 1, 1) - datetime.timedelta(days=1)).day
        q = f"pubStartDate={YEAR}-{m:02d}-01T00:00:00.000Z&pubEndDate={YEAR}-{m:02d}-{last}T23:59:59.999Z&resultsPerPage=1&noRejected"
        out[f"{YEAR}-{m:02d}"] = nvd(q)["totalResults"]
        log("  ", m, out[f"{YEAR}-{m:02d}"])
    return out
cve_por_mes = cached("meses.json", month_counts)

# ---------- B2. Histórico: severidad por día, contada con la puntuación CVSS disponible en cada CVE
log("Histórico por año")
HIST_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "historico.json")
HIST_YEARS = [YEAR - 3, YEAR - 2, YEAR - 1]
TEN_YEARS = list(range(YEAR - 9, YEAR))
norm = lambda x: re.sub(r"[^a-z0-9]", "", str(x).lower())
KEV_VEND = {}
for v in kev.values():
    k = norm(v.get("vendorProject", ""))
    if len(k) >= 3:
        KEV_VEND.setdefault(k, v.get("vendorProject"))
try:
    SRC = {i: x.get("name", "") for x in nvd("resultsPerPage=1000", "source").get("sources", []) for i in x.get("sourceIdentifiers", [])}
except Exception as e:
    SRC = {}
    stats["errors"].append("NVD sources: " + str(e)[:60])
_cna = {}
def vendor_of(c):
    """Proveedor de la CVE: el del CPE si lo hay; si no, el fabricante que la publicó como CNA."""
    v = norm(cpe_of(c)[0])
    if v:
        return v if v in KEV_VEND else None
    sid = c.get("sourceIdentifier", "")
    if sid not in _cna:
        n = norm(SRC.get(sid) or (sid.split("@")[-1].split(".")[0] if "@" in sid else ""))
        _cna[sid] = next((k for k in sorted(KEV_VEND, key=len, reverse=True) if len(k) >= 4 and n.startswith(k)), None)
    return _cna[sid]
def sev_idx(sc):
    return 4 if sc is None or sc <= 0 else 0 if sc >= 9 else 1 if sc >= 7 else 2 if sc >= 4 else 3
def scan(d0, d1):
    """Recorre las CVE publicadas entre dos fechas (ventanas de 119 días, límite de la NVD)."""
    rec, cur = {"dia": {}, "vend": {}}, d0
    while cur <= d1:
        nxt, start = min(cur + datetime.timedelta(days=118), d1), 0
        while True:
            r = nvd(f"pubStartDate={cur}T00:00:00.000Z&pubEndDate={nxt}T23:59:59.999Z&noRejected&resultsPerPage=2000&startIndex={start}")
            for it in r["vulnerabilities"]:
                c = it["cve"]
                rec["dia"].setdefault(c["published"][:10], [0] * 5)[sev_idx(cvss_of(c)[0])] += 1
                vk = vendor_of(c)
                if vk:
                    rec["vend"][vk] = rec["vend"].get(vk, 0) + 1
            start += r["resultsPerPage"]
            if start >= r["totalResults"] or not r["vulnerabilities"]:
                break
        log("   ", cur, "a", nxt, r["totalResults"])
        cur = nxt + datetime.timedelta(days=1)
    return rec
def to_closed(rec, y, keep_detail):
    sev = [[0] * 5 for _ in range(12)]
    for d, a in rec["dia"].items():
        if d.startswith(str(y)):
            for i in range(5):
                sev[int(d[5:7]) - 1][i] += a[i]
    out = {"cve": [sum(m) for m in sev], "sev": sev}
    if keep_detail:
        out["dia"], out["vend"] = rec["dia"], rec["vend"]
    return out

try:
    hist = json.load(open(HIST_FILE))
except Exception:
    hist = {}
PREV_URL = os.environ.get("PREV_DATA_URL") or (
    "https://{0}.github.io/{1}/data.json".format(*os.environ["GITHUB_REPOSITORY"].split("/", 1)) if "/" in os.environ.get("GITHUB_REPOSITORY", "") else "")
prev = {}
if PREV_URL and os.environ.get("HIST_ONLY") != "1":
    try:
        prev = json.loads(get(PREV_URL + "?" + str(int(time.time())), tries=2))
    except Exception as e:
        log("  sin datos previos:", str(e)[:60])
carried, carried_out = prev.get("cerrados") or {}, {}
def closed(y):
    k = str(y)
    if "sev" in hist.get(k, {}):
        return hist[k]
    if "sev" in carried.get(k, {}):
        carried_out[k] = carried[k]
        return carried[k]
    log("  calculando", y)
    pa = prev.get("anual") or {}
    rec = {"dia": pa["dia"], "vend": pa.get("vend", {})} if pa.get("anio") == y and pa.get("dia") else scan(datetime.date(y, 1, 1), datetime.date(y, 12, 31))
    out = to_closed(rec, y, y >= YEAR - 1)
    if os.environ.get("HIST_ONLY") == "1":
        hist[k] = out
        json.dump(hist, open(HIST_FILE, "w"), separators=(",", ":"))
    else:
        carried_out[k] = out
    return out
CLOSED = {y: closed(y) for y in sorted(set(TEN_YEARS), reverse=True)}
if os.environ.get("HIST_ONLY") == "1":
    log("LISTO histórico", {y: sum(c["cve"]) for y, c in CLOSED.items()})
    sys.exit(0)

# ---------- C. NVD hasKev (fecha de publicación de cada CVE del KEV)
log("NVD hasKev")
def has_kev():
    out, start = {}, 0
    while True:
        r = nvd(f"hasKev&resultsPerPage=2000&startIndex={start}")
        for it in r["vulnerabilities"]:
            c = it["cve"]
            sc, sev = cvss_of(c)
            out[c["id"]] = {"pub": c["published"][:10], "cvss": sc, "sev": sev,
                            "en": desc_of(c, "en"), "es": desc_of(c, "es")}
        start += r["resultsPerPage"]
        log("  ", start, "/", r["totalResults"])
        if start >= r["totalResults"] or not r["vulnerabilities"]:
            break
    return out
kev_nvd = cached("haskev.json", has_kev)

# ---------- D. NVD período (últimos 30 días)
log("NVD período")
p_start = (NOW - datetime.timedelta(days=PERIOD_DAYS)).strftime("%Y-%m-%dT%H:%M:%S.000Z")
p_end = NOW.strftime("%Y-%m-%dT%H:%M:%S.000Z")
def period():
    out, start = [], 0
    while True:
        r = nvd(f"pubStartDate={p_start}&pubEndDate={p_end}&noRejected&resultsPerPage=2000&startIndex={start}")
        for it in r["vulnerabilities"]:
            c = it["cve"]
            sc, sev = cvss_of(c)
            v, p = cpe_of(c)
            out.append({"id": c["id"], "pub": c["published"], "cvss": sc, "sev": sev, "v": v, "p": p,
                        "en": desc_of(c, "en"), "es": desc_of(c, "es"), "st": c.get("vulnStatus", "")})
        start += r["resultsPerPage"]
        log("  ", start, "/", r["totalResults"])
        if start >= r["totalResults"] or not r["vulnerabilities"]:
            break
    return {"start": p_start, "end": p_end, "items": out}
per = cached("periodo.json", period)
items = per["items"]

# ---------- D2. Año en curso por día: barrido completo semanal; el resto se arrastra de la publicación anterior
log("Año en curso por día")
pa = prev.get("anual") or {}
today = NOW.date()
fresh = (pa.get("anio") == YEAR and pa.get("dia") and pa.get("completo")
         and (today - datetime.date.fromisoformat(pa["completo"])).days < 7 and os.environ.get("FULL") != "1")
if fresh:
    an_dia, an_vend, an_full = pa["dia"], pa.get("vend", {}), pa["completo"]
    log("  arrastrado; último barrido completo", an_full)
else:
    rec = cached("anual.json", lambda: scan(datetime.date(YEAR, 1, 1), today))
    an_dia, an_vend, an_full = rec["dia"], rec["vend"], today.isoformat()
first_full = (NOW - datetime.timedelta(days=PERIOD_DAYS - 1)).date().isoformat()
recent = {}
for it in items:
    d = it["pub"][:10]
    if d >= first_full:
        recent.setdefault(d, [0] * 5)[sev_idx(it["cvss"])] += 1
an_dia = {d: a for d, a in an_dia.items() if d < first_full and d.startswith(str(YEAR))}
an_dia.update(recent)

# ---------- E. EPSS (volcado de hoy y de hace 7 días)
log("EPSS")
def epss_csv(date=None):
    name = "epss_scores-current.csv.gz" if date is None else f"epss_scores-{date}.csv.gz"
    raw = get("https://epss.empiricalsecurity.com/" + name, binary=True, timeout=180)
    txt = gzip.decompress(raw).decode()
    head = txt.split("\n", 1)[0]
    sd = re.search(r"score_date:([0-9T:\-+Z]+)", head)
    mv = re.search(r"model_version:([^,]+)", head)
    rows = {}
    rd = csv.reader(io.StringIO(txt))
    for row in rd:
        if len(row) == 3 and row[0].startswith("CVE-"):
            rows[row[0]] = (float(row[1]), float(row[2]))
    return rows, (sd.group(1) if sd else ""), (mv.group(1) if mv else "")
epss, epss_date, epss_model = epss_csv()
log("  hoy", len(epss), epss_date, epss_model)
ep_d = epss_date[:10] or NOW.strftime("%Y-%m-%d")
d7 = (datetime.date.fromisoformat(ep_d) - datetime.timedelta(days=7)).isoformat()
try:
    epss7, _, _ = epss_csv(d7)
    log("  hace 7 días", len(epss7))
except Exception as e:
    epss7 = {}
    stats["errors"].append("EPSS 7d: " + str(e))

def epss_ge10_on(days):
    """Cuántas CVE tenían EPSS de 10 % o más hace N días (None si el archivo no está)."""
    try:
        day = (datetime.date.fromisoformat(ep_d) - datetime.timedelta(days=days)).isoformat()
        rows, _, _ = epss_csv(day)
        return sum(1 for sc, _ in rows.values() if sc >= 0.1)
    except Exception as e:
        stats["errors"].append(f"EPSS -{days}d: {str(e)[:60]}")
        return None
e10_d1, e10_d30 = epss_ge10_on(1), epss_ge10_on(30)
log("  EPSS>=10% ayer", e10_d1, "hace 30 días", e10_d30)

bands = [0, 0, 0, 0]
for s, _ in epss.values():
    bands[0 if s < 0.01 else 1 if s < 0.1 else 2 if s < 0.5 else 3] += 1
top = sorted(epss.items(), key=lambda kv: -kv[1][0])[:25]
chg = []
if epss7:
    for c, (s, p) in epss.items():
        if s >= 0.1 or epss7.get(c, (0, 0))[0] >= 0.1:
            old = epss7.get(c)
            if old is not None:
                chg.append((c, round(s, 4), round(old[0], 4)))
    chg.sort(key=lambda x: -abs(x[1] - x[2]))
    chg = chg[:20]

# ---------- F. Exploit público
log("Exploits")
ex_n, ex_m, ex_e = set(), set(), set()
try:
    for line in get("https://raw.githubusercontent.com/projectdiscovery/nuclei-templates/main/cves.json").splitlines():
        m = re.search(r'"ID"\s*:\s*"(CVE-\d{4}-\d+)"', line)
        if m:
            ex_n.add(m.group(1).upper())
except Exception as e:
    stats["errors"].append("Nuclei: " + str(e))
try:
    msf = json.loads(get("https://raw.githubusercontent.com/rapid7/metasploit-framework/master/db/modules_metadata_base.json"))
    for mod in msf.values():
        if mod.get("type") in ("exploit", "auxiliary"):
            for ref in mod.get("references", []) or []:
                m = re.match(r"CVE-(\d{4}-\d+)", ref)
                if m:
                    ex_m.add("CVE-" + m.group(1))
except Exception as e:
    stats["errors"].append("Metasploit: " + str(e))
try:
    edb = get("https://gitlab.com/exploit-database/exploitdb/-/raw/main/files_exploits.csv")
    for row in csv.DictReader(io.StringIO(edb)):
        for m in re.findall(r"CVE-\d{4}-\d+", row.get("codes", "") or ""):
            ex_e.add(m)
except Exception as e:
    stats["errors"].append("Exploit-DB: " + str(e))
log("  nuclei", len(ex_n), "msf", len(ex_m), "edb", len(ex_e))
xflag = lambda c: (1 if c in ex_n else 0) | (2 if c in ex_m else 0) | (4 if c in ex_e else 0)

# ---------- G. SSVC (CISA Vulnrichment) para los candidatos del período
log("SSVC")
def cand_score(it):
    e = epss.get(it["id"], (0, 0))[0]
    return (it["id"] in kev) * 10 + e + ((it["cvss"] or 0) >= 9) * 0.5
cands = [it for it in items if it["id"] in kev or epss.get(it["id"], (0, 0))[0] >= 0.01 or (it["cvss"] or 0) >= 9]
cands = sorted(cands, key=lambda it: -cand_score(it))[:450]
def ssvc(cid):
    y, n = cid.split("-")[1], cid.split("-")[2]
    folder = (n[:-3] or "0") + "xxx"
    try:
        req = urllib.request.Request(f"https://raw.githubusercontent.com/cisagov/vulnrichment/develop/{y}/{folder}/{cid}.json", headers=UA)
        with urllib.request.urlopen(req, timeout=30) as r:
            j = json.loads(r.read())
    except Exception:
        return cid, ""
    for adp in j.get("containers", {}).get("adp", []):
        for met in adp.get("metrics", []):
            o = met.get("other", {})
            if o.get("type") == "ssvc":
                d = {}
                for opt in o.get("content", {}).get("options", []):
                    d.update(opt)
                e = {"active": "A", "poc": "P", "none": "N"}.get(str(d.get("Exploitation", "")).lower(), "")
                a = {"yes": "Y", "no": "N"}.get(str(d.get("Automatable", "")).lower(), "")
                t = {"total": "T", "partial": "P"}.get(str(d.get("Technical Impact", "")).lower(), "")
                return cid, e + "/" + a + "/" + t if e else ""
    return cid, ""
with ThreadPoolExecutor(8) as ex:
    ssvc_map = dict(ex.map(ssvc, [c["id"] for c in cands]))
log("  SSVC consultados", len(cands), "con datos", sum(1 for v in ssvc_map.values() if v))

# ---------- H. Ransomware por país en las Américas (solo conteos agregados)
log("Ransomware Américas")
AMERICAS = ("US CA MX GT BZ SV HN NI CR PA CU DO HT JM TT BS BB AG DM GD KN LC VC PR "
            "CO VE EC PE BO CL AR UY PY BR GY SR").split()
rans = {}
rw_hist = {str(y): [0] * 12 for y in HIST_YEARS + [YEAR]}
for cc in AMERICAS:
    arr = None
    for i in range(4):
        try:
            req = urllib.request.Request(f"https://api.ransomware.live/v2/countryvictims/{cc}", headers=UA)
            with urllib.request.urlopen(req, timeout=90) as r:
                arr = json.loads(r.read())
            break
        except urllib.error.HTTPError as e:
            if e.code == 404:  # la fuente responde 404 cuando no tiene registros del país
                arr = []
                break
            time.sleep(6 + i * 8)
        except Exception:
            time.sleep(6 + i * 8)
    if arr is None:
        stats["errors"].append("ransomware.live " + cc)
        continue
    by_m, groups, n = {}, {}, 0
    for v in arr if isinstance(arr, list) else []:
        d = str(v.get("attackdate") or v.get("discovered") or v.get("published") or "")[:10]
        if d[:4] in rw_hist and d[5:7].isdigit() and 1 <= int(d[5:7]) <= 12:
            rw_hist[d[:4]][int(d[5:7]) - 1] += 1
        if not d.startswith(str(YEAR)):
            continue
        n += 1
        by_m[d[:7]] = by_m.get(d[:7], 0) + 1
        g = str(v.get("group") or v.get("group_name") or "?").lower()
        groups[g] = groups.get(g, 0) + 1
    rans[cc] = {"n": n, "m": by_m, "g": sorted(groups.items(), key=lambda kv: -kv[1])}
    time.sleep(0.8)
log("  países", len(rans), "víctimas", sum(v["n"] for v in rans.values()))

# ---------- I. Ensamblar
log("Ensamblar")
# Tasa de explotación por proveedor: CVE publicadas desde el año anterior y cuántas de ellas están en KEV
v_tot = dict(CLOSED[YEAR - 1].get("vend") or {})
for k, n in an_vend.items():
    v_tot[k] = v_tot.get(k, 0) + n
v_kev = {}
for c, v in kev.items():
    if kev_nvd.get(c, {}).get("pub", "") >= f"{YEAR - 1}-01-01":
        k = norm(v.get("vendorProject", ""))
        v_kev[k] = v_kev.get(k, 0) + 1
VEND_ROWS = sorted(([KEV_VEND[k], v_tot[k], v_kev[k]] for k in v_kev if v_tot.get(k, 0) >= 100 and v_kev[k] >= 2 and v_kev[k] <= v_tot[k]),
                   key=lambda r: -r[2] / r[1])[:12]
rows, rest_day, rest_sev = [], {}, {}
for it in items:
    c = it["id"]
    e, pc = epss.get(c, (None, None))
    isk = c in kev
    keep = isk or (it["cvss"] or 0) >= 7 or (e or 0) >= 0.01 or (pc or 0) >= 0.9 or ssvc_map.get(c)
    day = it["pub"][:10]
    if not keep:
        rest_day[day] = rest_day.get(day, 0) + 1
        s = it["sev"] or "NONE"
        rest_sev[s] = rest_sev.get(s, 0) + 1
        continue
    old = epss7.get(c)
    rows.append([c, it["pub"][:16], it["cvss"], it["sev"],
                 None if e is None else round(e, 5), None if pc is None else round(pc, 4),
                 1 if isk else 0, 1 if isk and kev[c].get("knownRansomwareCampaignUse") == "Known" else 0,
                 it["v"], it["p"], it["en"], it["es"] if it["es"] != it["en"] else "",
                 ssvc_map.get(c, ""), xflag(c),
                 None if (e is None or old is None) else round(e - old[0], 4)])

kev_rows = []
for c, v in kev.items():
    n = kev_nvd.get(c, {})
    e = epss.get(c, (None, None))[0]
    kev_rows.append([c, v.get("vendorProject", ""), v.get("product", ""), v.get("vulnerabilityName", "")[:90],
                     v.get("dateAdded", ""), n.get("pub", ""), 1 if v.get("knownRansomwareCampaignUse") == "Known" else 0,
                     n.get("cvss"), None if e is None else round(e, 4), xflag(c)])
kev_rows.sort(key=lambda r: r[4])

top_rows = []
for c, (s, p) in top:
    top_rows.append([c, round(s, 4), round(p, 4), 1 if c in kev else 0, xflag(c)])

data = {
    "version": 1,
    "generado": NOW.strftime("%Y-%m-%dT%H:%M:%SZ"),
    "anio": YEAR,
    "periodo": {"desde": per["start"], "hasta": per["end"], "dias": PERIOD_DAYS, "total": len(items)},
    "cvePorMes": cve_por_mes,
    "kevCatalogo": {"version": kev_raw.get("catalogVersion"), "fecha": kev_raw.get("dateReleased"), "total": len(kev)},
    "epss": {"fecha": ep_d, "modelo": epss_model, "total": len(epss), "bandas": bands, "top": top_rows,
             "cambios": [[c, a, b, 1 if c in kev else 0] for c, a, b in chg], "ge10": bands[2] + bands[3]},
    "kev": kev_rows,
    "filas": rows,
    "resto": {"porDia": rest_day, "porSev": rest_sev},
    "ssvc": {"consultados": len(cands), "conDatos": sum(1 for v in ssvc_map.values() if v)},
    "exploits": {"nuclei": len(ex_n), "metasploit": len(ex_m), "exploitdb": len(ex_e),
                 "anio": sum(1 for c in (ex_n | ex_m | ex_e) if c.startswith(f"CVE-{YEAR}-"))},
    "ransomware": rans,
    "inc": {"cvePrevYtd": sum(sum(a) for d, a in (CLOSED[YEAR - 1].get("dia") or {}).items() if d[5:] <= NOW.strftime("%m-%d")),
            "cve24": sum(1 for it in items if it["pub"][:19] >= (NOW - datetime.timedelta(hours=24)).strftime("%Y-%m-%dT%H:%M:%S")),
            "cve30": len(items), "e10_1": e10_d1, "e10_30": e10_d30},
    "anual": {"anio": YEAR, "completo": an_full, "dia": an_dia, "vend": an_vend},
    "cerrados": carried_out,
    "diaPrev": {d: sum(a) for d, a in (CLOSED[YEAR - 1].get("dia") or {}).items()},
    "hist": {"anios": HIST_YEARS + [YEAR],
             "cve": dict({str(y): CLOSED[y]["cve"] for y in HIST_YEARS}, **{str(YEAR): [cve_por_mes[k] for k in sorted(cve_por_mes)]}),
             "crit": dict({str(y): [m[0] for m in CLOSED[y]["sev"]] for y in HIST_YEARS},
                          **{str(YEAR): [sum(a[0] for d, a in an_dia.items() if d[5:7] == f"{m:02d}") for m in range(1, NOW.month + 1)]}),
             "rw": {y: (v if y != str(YEAR) else v[:NOW.month]) for y, v in rw_hist.items()}},
    "diez": {"anios": TEN_YEARS + [YEAR],
             "sev": dict({str(y): [sum(m[i] for m in CLOSED[y]["sev"]) for i in range(5)] for y in TEN_YEARS},
                         **{str(YEAR): [sum(a[i] for a in an_dia.values()) for i in range(5)]})},
    "vendTasa": VEND_ROWS,
    "peticionesNvd": stats["nvd"],
    "errores": stats["errors"],
}
json.dump(data, open(OUT, "w"), ensure_ascii=False, separators=(",", ":"))
log("LISTO", OUT, os.path.getsize(OUT), "bytes; filas", len(rows), "kev", len(kev_rows), "errores", stats["errors"])
