"""Regla de prioridad P1 a P4 con los umbrales por defecto. Es la misma de app.js (basePrio);
si se cambia una, hay que cambiar la otra."""

T1, T2 = 0.5, 0.1


def prio_py(epss, cvss, kev, ssvc, pct, t1=T1, t2=T2):
    """Devuelve (prioridad, clave del motivo)."""
    e, c = epss or 0, cvss or 0
    sv = (ssvc or "").split("/")
    if kev:
        return 1, "kev"
    if sv[0] == "A":
        return 1, "ssvca"
    if e >= t1:
        return 1, "e1"
    if e >= t2:
        return 2, "e2"
    if c >= 9 and e >= 0.01:
        return 2, "c9"
    if sv[0] == "P" and len(sv) > 1 and sv[1] == "Y":
        return 2, "ssvcp"
    if c >= 7:
        return 3, "c7"
    if (pct or 0) >= 0.9:
        return 3, "p90"
    return 4, "rest"
