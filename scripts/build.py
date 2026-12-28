#!/usr/bin/env python3
"""Arma el sitio publicable a partir de site/ y de los datos del recolector.

Uso: python scripts/build.py [origen=site] [destino=_site]

Genera en el destino: una página estática por cada CVE P1 o en KEV (cve/CVE-....html), la imagen de vista
previa (og.png), el contenido visible sin JavaScript dentro de index.html y la huella de app.js para la caché.
Variables: SITE_URL (dirección pública, termina en /) e INDEXAR=1 para permitir buscadores.
"""
import json, os, sys, shutil, hashlib, datetime, re, time, urllib.request, urllib.error
from html import escape as E
from prioridad import prio_py, T1, T2

SRC = sys.argv[1] if len(sys.argv) > 1 else "site"
OUT = sys.argv[2] if len(sys.argv) > 2 else "_site"
URL_PLANTILLA = "https://noelinares-svg.github.io/vulnerabilitiestrend/"
repo = os.environ.get("GITHUB_REPOSITORY", "")
SITE_URL = os.environ.get("SITE_URL") or ("https://{0}.github.io/{1}/".format(*repo.split("/", 1)) if "/" in repo else URL_PLANTILLA)
INDEXAR = os.environ.get("INDEXAR") == "1"
DEMO = "https://www.vicarius.io/request-a-demo?utm_source=vulnerabilidades&utm_medium=referral&utm_campaign=priorizacion_beta&utm_content=pagina_cve"
HERE = os.path.dirname(os.path.abspath(__file__))

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
shutil.copytree(SRC, OUT)
D = json.load(open(os.path.join(SRC, "data.json")))
FILAS = json.load(open(os.path.join(SRC, "filas.json")))["filas"]
DET = {"f": {}, "k": {}}
for _n in sorted(os.listdir(os.path.join(SRC, "detalle"))):       # la ficha de cada CVE viene repartida en 32 partes
    _d = json.load(open(os.path.join(SRC, "detalle", _n)))
    DET["f"].update(_d["f"]); DET["k"].update(_d["k"])
Y = str(D["anio"])
GEN = D["generado"]
MES = {"es": "ene feb mar abr may jun jul ago sep oct nov dic".split(), "pt": "jan fev mar abr mai jun jul ago set out nov dez".split(),
       "en": "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()}


def fecha(s, lang="es"):
    if not s:
        return "–"
    y, m, d = s[:10].split("-")
    return f"{MES[lang][int(m) - 1]} {int(d)}, {y}" if lang == "en" else f"{int(d)} {MES[lang][int(m) - 1]} {y}"


def num(x, lang="es", dec=0):
    s = f"{x:,.{dec}f}"
    return s if lang == "en" else s.replace(",", "·").replace(".", ",").replace("·", ".")


def pct(x, lang="es", dec=1):
    return num(x * 100, lang, dec) + ("%" if lang == "en" else " %")


# ---------- Textos de las páginas por CVE: [es, pt, en]
L = ["es", "pt", "en"]
TX = {
    "volver": ["← Panorama de vulnerabilidades", "← Panorama de vulnerabilidades", "← Vulnerability overview"],
    "prio": ["Prioridad", "Prioridade", "Priority"],
    "p1": ["Atender ya", "Tratar já", "Act now"], "p2": ["Prioridad alta", "Prioridade alta", "High priority"],
    "p3": ["Planificada", "Planejada", "Planned"], "p4": ["Rutina", "Rotina", "Routine"],
    "pub": ["Publicada", "Publicada", "Published"], "sincvss": ["Sin puntuar", "Sem pontuação", "Not scored"],
    "epss": ["Probabilidad de explotación (EPSS)", "Probabilidade de exploração (EPSS)", "Exploitation probability (EPSS)"],
    "kev": ["Explotación confirmada (CISA KEV)", "Exploração confirmada (CISA KEV)", "Confirmed exploitation (CISA KEV)"],
    "kev_si": ["Sí, agregada el {d}", "Sim, adicionada em {d}", "Yes, added on {d}"], "no": ["No", "Não", "No"],
    "due": ["Fecha límite de CISA", "Prazo da CISA", "CISA due date"],
    "acc": ["Acción requerida por CISA (texto original)", "Ação exigida pela CISA (texto original)", "Action required by CISA"],
    "rw": ["Uso conocido en ransomware", "Uso conhecido em ransomware", "Known ransomware use"], "si": ["Sí", "Sim", "Yes"],
    "exp": ["Exploit público", "Exploit público", "Public exploit"],
    "cwe": ["Debilidad (CWE)", "Fraqueza (CWE)", "Weakness (CWE)"], "ver": ["Versiones afectadas", "Versões afetadas", "Affected versions"],
    "adv": ["Aviso o parche del fabricante", "Aviso ou correção do fabricante", "Vendor advisory or patch"],
    "abrir": ["Abrir el aviso", "Abrir o aviso", "Open the advisory"], "prod": ["Proveedor y producto", "Fornecedor e produto", "Vendor and product"],
    "desc": ["Descripción", "Descrição", "Description"], "orig": ["Texto original de la fuente (en inglés).", "Texto original da fonte (em inglês).", ""],
    "nvd": ["Ver en NVD", "Ver na NVD", "View in NVD"], "demo": ["Remediar con vRx", "Remediar com vRx", "Remediate with vRx"],
    "corte": ["Datos de fuentes públicas. Corte {d} UTC.", "Dados de fontes públicas. Corte {d} UTC.", "Data from public sources. Cut {d} UTC."],
    "nodato": ["Sin dato en la fuente", "Sem dado na fonte", "Not available from the source"],
    "r_kev": ["Está en CISA KEV: se explota activamente.", "Está no CISA KEV: é explorada ativamente.", "Listed in CISA KEV: actively exploited."],
    "r_ssvca": ["SSVC de CISA reporta explotación activa.", "O SSVC da CISA reporta exploração ativa.", "CISA SSVC reports active exploitation."],
    "r_e1": ["EPSS de {e} supera el umbral de P1 ({t}).", "EPSS de {e} supera o limite de P1 ({t}).", "EPSS of {e} exceeds the P1 threshold ({t})."],
    "r_e2": ["EPSS de {e} supera el umbral de P2 ({t}).", "EPSS de {e} supera o limite de P2 ({t}).", "EPSS of {e} exceeds the P2 threshold ({t})."],
    "r_c9": ["CVSS de {c} con EPSS de 1 % o más.", "CVSS de {c} com EPSS de 1 % ou mais.", "CVSS of {c} with EPSS of 1% or more."],
    "r_ssvcp": ["SSVC: prueba de concepto pública y explotación automatizable.", "SSVC: prova de conceito pública e exploração automatizável.", "SSVC: public proof of concept and automatable exploitation."],
    "r_c7": ["CVSS de {c} (alto o crítico) sin señales de explotación.", "CVSS de {c} (alto ou crítico) sem sinais de exploração.", "CVSS of {c} (high or critical) with no exploitation signals."],
    "r_p90": ["Percentil EPSS de 90 o más.", "Percentil EPSS de 90 ou mais.", "EPSS percentile of 90 or higher."],
    "r_rest": ["Sin señales de explotación ni severidad alta.", "Sem sinais de exploração nem severidade alta.", "No exploitation signals or high severity."],
    "titulo": ["{c}: prioridad P{p} | Vicarius", "{c}: prioridade P{p} | Vicarius", "{c}: priority P{p} | Vicarius"],
}


def tri(key, **kw):
    """Texto en español con las otras dos lenguas en atributos; un script mínimo las intercambia."""
    out = []
    for i, lg in enumerate(L):
        s = TX[key][i]
        for k, v in kw.items():
            s = s.replace("{" + k + "}", v[i] if isinstance(v, (list, tuple)) else str(v))
        out.append(s)
    return f'<span data-pt="{E(out[1], True)}" data-en="{E(out[2], True)}">{E(out[0])}</span>'


CSS = """*{box-sizing:border-box}body{margin:0;background:#fff;color:#24273E;font:16px/1.55 "Basier Square","Geist","Albert Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;letter-spacing:-.01em}
a{color:#4C51F0}.w{max-width:820px;margin:0 auto;padding:22px 20px 56px}.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:30px;padding-bottom:18px;border-bottom:1px solid #EBEBFE}
.top img{height:36px;width:auto;display:block}.lg{display:inline-flex;gap:2px;padding:3px;border-radius:10px;background:#F7F8FD;box-shadow:inset 0 0 0 1px #CCCCDF}
.lg button{background:transparent;border:0;color:#737484;border-radius:7px;padding:5px 11px;font:inherit;font-size:13px;font-weight:500;cursor:pointer}
.lg button[aria-pressed=true]{background:#4C51F0;color:#fff;box-shadow:inset 0 1px 0 #818AFF}h1{font-size:clamp(28px,5vw,44px);font-weight:500;letter-spacing:-.05em;line-height:1.1;margin:16px 0 12px;font-family:"Basier Mono","Geist Mono",ui-monospace,Menlo,Consolas,monospace}
.pill{display:inline-block;border-radius:6px;padding:3px 10px;font-weight:600;font-size:13px;color:#fff;font-family:"Basier Mono","Geist Mono",ui-monospace,Menlo,Consolas,monospace}.p1{background:#C2410C}.p2{background:#D81B55}.p3{background:#8F35C4}.p4{background:#6E7088}
.why{font-size:18px;font-weight:500;color:#24273E;margin:8px 0 24px}dl{display:grid;grid-template-columns:minmax(150px,34%) 1fr;gap:0;margin:0;border:1px solid #DFE0FA;border-radius:10px;overflow:hidden;background:#fff;box-shadow:0 1px 2px rgba(34,34,115,.05),0 16px 36px -20px rgba(34,34,115,.2)}
dt,dd{margin:0;padding:12px 16px;border-bottom:1px solid #EBEBFE;overflow-wrap:anywhere}dt{color:#737484;background:#FAFAFF;font-family:"Basier Mono","Geist Mono",ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;padding-top:15px}dl>:nth-last-child(-n+2){border-bottom:0}
.desc{margin:24px 0;color:#5C5E75}.acts{display:flex;gap:14px;flex-wrap:wrap;margin-top:24px}.btn{display:inline-block;background:#4C51F0;color:#fff;border-radius:10px;padding:11px 20px;text-decoration:none;font-weight:500;box-shadow:inset 0 1px 0 #818AFF,0 3px 0 #383CC3}
.btn.g{background:#F7F8FD;color:#484A61;box-shadow:inset 0 0 0 1px #CCCCDF,0 3px 0 #CCCCDF}footer{margin-top:38px;padding-top:18px;border-top:1px solid #EBEBFE;color:#737484;font-size:13px}em{color:#737484}
@media(max-width:560px){dl{grid-template-columns:1fr}dt{border-bottom:0;padding-bottom:4px}}"""
JS = """(function(){var L=["es","pt","en"],l="es";try{var q=new URLSearchParams(location.search).get("lang")||localStorage.getItem("vx_lang");if(L.indexOf(q)>=0)l=q}catch(e){}
function set(x){l=x;document.documentElement.lang=x;document.querySelectorAll("[data-pt]").forEach(function(n){if(!n.dataset.es)n.dataset.es=n.textContent;n.textContent=n.dataset[x]||n.dataset.es});
document.querySelectorAll(".lg button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===x)});document.querySelectorAll("a[data-home]").forEach(function(a){a.href="../?lang="+x});try{localStorage.setItem("vx_lang",x)}catch(e){}}
document.querySelector(".lg").addEventListener("click",function(e){var b=e.target.closest("button");if(b)set(b.dataset.l)});set(l)})();"""

# Las páginas por CVE llevan el mismo contador de visitas que la principal: se toma de app.js para no duplicarlo.
_app = open(os.path.join(SRC, "app.js"), encoding="utf-8").read()
_cnt = re.search(r"/\*CONTADOR\*/(.*?)/\*FIN CONTADOR\*/", _app, flags=re.S)
if _cnt:
    JS += "\n" + _cnt.group(1).strip()

PV = hashlib.sha1((CSS + JS).encode()).hexdigest()[:8]


def pagina(c, r):
    """r: dict con pub, cvss, sev, epss, pct, kev(fila KEV o None), ssvc, x, v, p, en, es, cwe, ver, adv, acc."""
    p, k = prio_py(r["epss"], r["cvss"], bool(r["kev"]), r.get("ssvc", ""), r.get("pct"))
    kv = r["kev"]
    why = tri("r_" + k, e=[pct(r["epss"] or 0, lg) for lg in L], t=[pct(T1 if k == "e1" else T2, lg, 0) for lg in L],
              c=[num(r["cvss"] or 0, lg, 1) for lg in L])
    rows = [(tri("pub"), tri_raw([fecha(r["pub"], lg) for lg in L]))]
    rows.append(("CVSS", tri_raw([num(r["cvss"], lg, 1) + (" · " + r["sev"] if r["sev"] else "") for lg in L]) if r["cvss"] is not None else tri("sincvss")))
    rows.append((tri("epss"), tri_raw([pct(r["epss"], lg, 2) + " · " + fecha(D["epss"]["fecha"], lg) for lg in L]) if r["epss"] is not None else tri("nodato")))
    rows.append((tri("kev"), tri("kev_si", d=[fecha(kv[4], lg) for lg in L]) if kv else tri("no")))
    if kv:
        if len(kv) > 10 and kv[10]:
            rows.append((tri("due"), tri_raw([fecha(kv[10], lg) for lg in L])))
        if r.get("acc"):
            rows.append((tri("acc"), E(r["acc"])))
        rows.append((tri("rw"), tri("si") if kv[6] else tri("no")))
    xs = [n for b, n in ((1, "Nuclei"), (2, "Metasploit"), (4, "Exploit-DB")) if (r.get("x") or 0) & b]
    rows.append((tri("exp"), E(", ".join(xs)) if xs else tri("no")))
    if r.get("v"):
        rows.append((tri("prod"), E((r["v"] + " · " + r.get("p", "")).strip(" ·"))))
    if r.get("cwe"):
        rows.append((tri("cwe"), ", ".join(f'<a href="https://cwe.mitre.org/data/definitions/{E(x[4:])}.html" rel="noopener">{E(x)}</a>' for x in r["cwe"] if x[4:].isdigit()) or tri("nodato")))
    rows.append((tri("ver"), E(r["ver"]) if r.get("ver") else tri("nodato")))
    rows.append((tri("adv"), f'<a href="{E(r["adv"], True)}" rel="noopener nofollow">{tri("abrir")}</a>' if (r.get("adv") or "").startswith("http") else tri("nodato")))
    d_es = r.get("es") or r.get("en") or ""
    desc = (f'<span data-pt="{E(r.get("en") or d_es, True)}" data-en="{E(r.get("en") or d_es, True)}">{E(d_es)}</span>' if d_es else tri("nodato"))
    nota = "" if r.get("es") or not d_es else " <em>" + tri("orig") + "</em>"
    meta_d = E((d_es or c)[:200], True)
    url = SITE_URL + "cve/" + c + ".html"
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": c, "url": url, "dateModified": GEN, "description": (d_es or c)[:300],
          "isPartOf": {"@type": "WebSite", "name": "Vicarius", "url": SITE_URL}}
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(TX["titulo"][0].replace("{c}", c).replace("{p}", str(p)))}</title>
<meta name="description" content="{meta_d}">{'' if INDEXAR else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{url}"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="icon" href="../favicon-32.png" sizes="32x32" type="image/png">
<meta property="og:type" content="article"><meta property="og:title" content="{E(c)} · P{p}"><meta property="og:description" content="{meta_d}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE_URL}og.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="p.css?v={PV}"></head><body><div class="w">
<div class="top"><a data-home href="../" aria-label="Vicarius"><img src="../logo-light.svg" alt="Vicarius" width="94" height="36"></a>
<div class="lg" role="group" aria-label="Idioma"><button type="button" data-l="es">ES</button> <button type="button" data-l="pt">PT</button> <button type="button" data-l="en">EN</button></div></div>
<a data-home href="../">{tri("volver")}</a>
<h1>{E(c)}</h1>
<div><span class="pill p{p}">P{p}</span> {tri("p" + str(p))}</div>
<p class="why">{why}</p>
<dl>{"".join(f"<dt>{a}</dt><dd>{b}</dd>" for a, b in rows)}</dl>
<p class="desc">{desc}{nota}</p>
<div class="acts"><a class="btn" href="{DEMO}" rel="noopener">{tri("demo")}</a><a class="btn g" href="https://nvd.nist.gov/vuln/detail/{E(c)}" rel="noopener">{tri("nvd")}</a></div>
<footer>{tri("corte", d=[fecha(GEN, lg) + " " + GEN[11:16] for lg in L])} · <a href="https://www.vicarius.io" rel="noopener">vicarius.io</a></footer>
</div><script src="p.js?v={PV}"></script></body></html>"""


def tri_raw(vals):
    return f'<span data-pt="{E(vals[1], True)}" data-en="{E(vals[2], True)}">{E(vals[0])}</span>'


# ---------- 1. Páginas por CVE: todas las del KEV y las P1 del período
KEV = {k[0]: k for k in D["kev"]}
recs = {}
for c, k in KEV.items():
    d = DET["k"].get(c) or ["", "", [], "", "", "", "", ""]
    recs[c] = {"pub": k[5], "cvss": k[7], "sev": "", "epss": k[8], "pct": None, "kev": k, "ssvc": "", "x": k[9], "v": k[1], "p": k[2],
               "acc": d[0], "adv": d[1] or d[5], "cwe": d[2], "ver": d[4], "en": d[6] or d[3], "es": d[7]}
for r in FILAS:
    c = r[0]
    p = prio_py(r[4], r[2], r[6], r[12], r[5])[0]
    if p != 1 and c not in KEV:
        continue
    f = DET["f"].get(c) or ["", "", [], "", ""]
    base = recs.get(c, {})
    recs[c] = dict(base, pub=r[1][:10], cvss=r[2], sev=r[3], epss=r[4], pct=r[5], kev=KEV.get(c), ssvc=r[12], x=r[13],
                   v=r[8] or base.get("v", ""), p=r[9] or base.get("p", ""), en=f[0] or base.get("en", ""), es=f[1] or base.get("es", ""),
                   cwe=f[2] or base.get("cwe", []), ver=f[3] or base.get("ver", ""), adv=base.get("adv") or f[4], acc=base.get("acc", ""))
os.makedirs(os.path.join(OUT, "cve"), exist_ok=True)
open(os.path.join(OUT, "cve", "p.css"), "w").write(CSS)      # estilos y script compartidos por todas las páginas de CVE
open(os.path.join(OUT, "cve", "p.js"), "w").write(JS)
for c, r in recs.items():
    if re.fullmatch(r"CVE-\d{4}-\d+", c):
        open(os.path.join(OUT, "cve", c + ".html"), "w", encoding="utf-8").write(pagina(c, r))

# ---------- 2. Cifras del día (vista previa y contenido sin JavaScript)
tot = sum(D["cvePorMes"].values())
kev_y = [k for k in D["kev"] if k[4].startswith(Y)]
H = D.get("hoy") or {}
CIF = [(num(tot), f"CVE publicadas en {Y}"), (num(len(kev_y)), f"Entradas al KEV en {Y}"),
       (num(H.get("p1", 0)), "Prioridad 1 en 30 días"), (num(D["epss"]["ge10"]), "CVE con EPSS de 10\u00a0% o más")]

try:
    from PIL import Image, ImageDraw, ImageFont
    def font(sz, bold=False):
        for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf" % ("-Bold" if bold else ""), "DejaVuSans%s.ttf" % ("-Bold" if bold else "")):
            try:
                return ImageFont.truetype(p, sz)
            except Exception:
                pass
        return ImageFont.load_default()
    W, Hh = 1200, 630
    im = Image.new("RGB", (W, Hh), "#222273")
    dr = ImageDraw.Draw(im)
    for x in range(660, W, 56):                     # retícula de la marca, a la derecha
        dr.line([(x, 0), (x, 300)], fill="#2E2F86")
    for y in range(0, 300, 56):
        dr.line([(660, y), (W, y)], fill="#2E2F86")
    dr.rectangle([0, 0, W, 10], fill="#AAABF8")
    try:
        lg = Image.open(os.path.join(HERE, "og-logo.png")).convert("RGBA")
        lg = lg.resize((int(lg.width * 64 / lg.height), 64))
        im.paste(lg, (64, 54), lg)
    except Exception:
        dr.text((64, 60), "vicarius", font=font(44, True), fill="#FFFFFF")
    dr.text((64, 158), "Qué se está explotando", font=font(54, True), fill="#FFFFFF")
    dr.text((64, 226), "y qué parchear primero", font=font(54, True), fill="#AAABF8")
    bw, gap, y0 = 250, 24, 338
    for i, (v, k) in enumerate(CIF):
        x0 = 64 + i * (bw + gap)
        dr.rounded_rectangle([x0, y0, x0 + bw, y0 + 172], radius=18, fill="#191952", outline="#4648C7", width=2)
        dr.text((x0 + 22, y0 + 30), v, font=font(44, True), fill="#FF7A3D" if i in (1, 2) else "#FFFFFF")
        words, line, ln = k.split(), "", 0                      # rótulo en dos líneas como máximo
        for w in words + [""]:
            t = (line + " " + w).strip()
            if (not w or dr.textlength(t, font=font(20)) > bw - 44) and line:
                dr.text((x0 + 22, y0 + 100 + ln * 28), line, font=font(20), fill="#D9DAFC")
                ln += 1
                line = w
            else:
                line = t
    dr.text((64, 556), f"Corte de datos: {fecha(GEN)}, {GEN[11:16]} UTC  ·  Fuentes: NVD, CISA KEV, EPSS", font=font(22), fill="#CCCEFF")
    dr.text((W - 64 - dr.textlength("vicarius.io", font=font(22, True)), 556), "vicarius.io", font=font(22, True), fill="#FFFFFF")
    im.save(os.path.join(OUT, "og.png"), optimize=True)
except Exception as e:   # sin Pillow el sitio sigue funcionando con la imagen anterior, si existe
    print("AVISO: no se generó og.png:", e)

# ---------- 3. index.html: contenido sin JavaScript, huella de app.js, dirección pública e indexación
ayer = (datetime.date.fromisoformat(GEN[:10]) - datetime.timedelta(days=1)).isoformat()
del_dia = [r for r in FILAS if r[1][:10] == ayer]
pr = {r[0]: prio_py(r[4], r[2], r[6], r[12], r[5])[0] for r in del_dia}
orden = sorted((r for r in del_dia if pr[r[0]] <= 2), key=lambda r: (pr[r[0]], -(r[4] or 0), -(r[2] or 0)))[:5]
ssr = [f'<div class="wrap" id="ssr"><h2>Resumen del {fecha(ayer)}</h2><ul>',
       f"<li>CVE publicadas en NVD ese día: {num(len(del_dia) + D['resto']['porDia'].get(ayer, 0))}</li>",
       f"<li>Nuevas en CISA KEV: {num(sum(1 for k in D['kev'] if k[4] == ayer))}</li>",
       f"<li>Prioridad 1: {num(sum(1 for v in pr.values() if v == 1))} · Prioridad 2: {num(sum(1 for v in pr.values() if v == 2))}</li></ul>",
       "<h2>Cifras clave</h2><ul>" + "".join(f"<li>{E(k)}: {E(v)}</li>" for v, k in CIF) + "</ul>"]
if orden:
    ssr.append("<h2>Atender primero</h2><ul>" + "".join(
        f'<li>P{pr[r[0]]} <a href="cve/{E(r[0])}.html">{E(r[0])}</a>{" (" + E((r[8] + " " + r[9]).strip()) + ")" if r[8] else ""}'
        f' · CVSS {num(r[2], dec=1) if r[2] is not None else "–"} · EPSS {pct(r[4]) if r[4] is not None else "–"}{" · KEV" if r[6] else ""}</li>'
        if (pr[r[0]] == 1 or r[6]) else
        f'<li>P{pr[r[0]]} {E(r[0])}{" (" + E((r[8] + " " + r[9]).strip()) + ")" if r[8] else ""} · CVSS {num(r[2], dec=1) if r[2] is not None else "–"} · EPSS {pct(r[4]) if r[4] is not None else "–"}</li>'
        for r in orden) + "</ul>")
ssr.append(f"<p>Corte de datos: {fecha(GEN)}, {GEN[11:16]} UTC. Fuentes: NVD, CISA KEV, EPSS, SSVC.</p></div>")

p_idx = os.path.join(OUT, "index.html")
html = open(p_idx, encoding="utf-8").read()
h = hashlib.sha1(open(os.path.join(OUT, "app.js"), "rb").read()).hexdigest()[:10]
assert html.count("app.js?v=dev") == 1 and "<!--SSR-->" in html
html = html.replace("app.js?v=dev", "app.js?v=" + h)
html = re.sub(r"<!--SSR-->.*?<!--/SSR-->", lambda m: "<!--SSR-->" + "".join(ssr) + "<!--/SSR-->", html, flags=re.S)
html = re.sub(r'"dateModified":"[^"]*"', '"dateModified":"' + GEN + '"', html)
html = html.replace(URL_PLANTILLA, SITE_URL)
if INDEXAR:
    html = re.sub(r'<meta name="robots" content="noindex">\s*', "", html)
    urls = [SITE_URL, SITE_URL + "?lang=pt", SITE_URL + "?lang=en"] + [SITE_URL + "cve/" + c + ".html" for c in sorted(recs)]
    open(os.path.join(OUT, "sitemap.xml"), "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"<url><loc>{E(u)}</loc><lastmod>{GEN[:10]}</lastmod></url>\n" for u in urls) + "</urlset>\n")
    open(os.path.join(OUT, "robots.txt"), "w").write("User-agent: *\nAllow: /\nSitemap: " + SITE_URL + "sitemap.xml\n")
open(p_idx, "w", encoding="utf-8").write(html)

# ---------- 4. Visitas: lectura del contador de GitHub e historial por día (visitas.json, lo usa visitas.html)
# GitHub guarda el total de descargas de v.txt (páginas vistas, versión "contador") y u.txt (visitantes por día, versión "contador-u").
# La cifra de GitHub se actualiza unos 10 minutos después de cada petición.
# Aquí se anota, una vez por corrida, el acumulado del día (UTC). El historial se arrastra de la publicación anterior,
# igual que hace el recolector con data.json; el total acumulado vive en GitHub y no depende de este archivo.
# Punto de partida fijo del conteo: acumulado de GitHub al instalarlo, que solo tenía las descargas de prueba. Con None se toma la primera lectura.
VISITAS_BASE = {"v": 7, "u": 1, "dia": "2026-12-28"}


def _json(url, tok=None, tries=4):
    hd = {"User-Agent": "vulnerabilitiestrend", "Accept": "application/vnd.github+json"}
    if tok:
        hd["Authorization"] = "Bearer " + tok
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=hd), timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None                      # no existe: no es un fallo
            err = e
        except Exception as e:
            err = e
        time.sleep(3 * (i + 1))
    raise err


def visitas():
    if "/" not in repo:
        return "sin repositorio (construcción local)"
    prev, fallo = {}, 0
    for nombre in ("visitas.json", "visitas.bak.json"):      # dos copias: basta con que una se pueda leer
        try:
            d = _json(SITE_URL + nombre + "?t=" + str(int(time.time()))) or {}
        except Exception:
            fallo += 1
            continue
        if d.get("base") and not prev.get("base"):
            prev["base"] = d["base"]
        for dia, c in (d.get("dias") or {}).items():
            o = prev.setdefault("dias", {}).setdefault(dia, {"v": 0, "u": 0})
            o["v"], o["u"] = max(o["v"], int(c.get("v", 0))), max(o["u"], int(c.get("u", 0)))
    if fallo == 2:
        return "no se pudo leer el historial publicado; no se escribe (el total sigue en GitHub)"
    tok, c, falta = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN"), {}, False
    for tag, nombre in (("contador", "v.txt"), ("contador-u", "u.txt")):
        try:
            rel = _json("https://api.github.com/repos/%s/releases/tags/%s" % (repo, tag), tok)
        except Exception:
            continue
        if rel is None:
            falta = True
            continue
        for a in rel.get("assets", []):
            if a["name"] == nombre:
                c[nombre] = int(a.get("download_count") or 0)
    out = {"base": VISITAS_BASE or prev.get("base"), "dias": prev.get("dias", {})}
    nota = "sin lectura nueva"
    if "v.txt" in c and "u.txt" in c:
        hoy = datetime.datetime.now(datetime.timezone.utc).date().isoformat()      # día de la lectura, en UTC
        if not out["base"]:
            out["base"] = {"v": c["v.txt"], "u": c["u.txt"], "dia": hoy}     # punto de partida: lo anterior no cuenta
        o = out["dias"].setdefault(hoy, {"v": 0, "u": 0})
        o["v"], o["u"] = max(o["v"], c["v.txt"]), max(o["u"], c["u.txt"])
        nota = "páginas vistas %d, visitantes por día %d (acumulados)" % (c["v.txt"], c["u.txt"])
    elif falta:
        nota = "falta alguna de las versiones contador"
    if out["base"]:
        out["act"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        out["dias"] = dict(sorted(out["dias"].items()))
        for nombre in ("visitas.json", "visitas.bak.json"):
            json.dump(out, open(os.path.join(OUT, nombre), "w"), separators=(",", ":"))
    return nota


try:
    print("VISITAS:", visitas())
except Exception as e:                          # el contador nunca debe impedir la publicación de los datos
    print("AVISO: visitas:", str(e)[:120])
print("LISTO", OUT, "| páginas por CVE:", len(recs), "| app.js", h, "| indexar:", INDEXAR, "| url:", SITE_URL)
