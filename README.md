# Priorización de vulnerabilidades

Sitio estático trilingüe (español, portugués, inglés) que cruza NVD, CISA KEV, EPSS y SSVC con señales de exploit público y asigna a cada vulnerabilidad una prioridad de P1 a P4.

Versión en línea: https://noelinares-svg.github.io/vulnerabilitiestrend/

## Estructura

| Ruta | Qué es |
|---|---|
| `site/index.html` | El sitio completo: HTML, estilos y lógica en un solo archivo |
| `site/logo-light.svg`, `site/logo-dark.svg` | Logo de Vicarius para tema claro y oscuro |
| `site/data.json` | Datos. Se genera en cada actualización; no se guarda en el repositorio |
| `scripts/collect.py` | Recolector: descarga las fuentes y genera `data.json` (Python 3, sin dependencias externas) |
| `scripts/historico.json` | Años ya cerrados (los nueve anteriores): CVE por mes y severidad; del año anterior guarda además el detalle por día y por proveedor. Se calcula una vez con `HIST_ONLY=1 python scripts/collect.py x.json` |
| `.github/workflows/actualizar.yml` | Recolecta, publica en GitHub Pages y ordena la siguiente corrida para una hora después (se relanza sola) |
| `.github/workflows/vigia.yml` | Respaldo programado: reinicia la cadena de `actualizar.yml` si se detuvo |

## Cómo funciona

1. `collect.py` consulta las fuentes públicas y escribe `site/data.json` (unos 2 MB).
2. `index.html` lee ese archivo y dibuja indicadores, gráficos y tabla en el navegador.
3. No hay servidor ni base de datos: cualquier hosting de archivos estáticos sirve.

## Probarlo en un equipo

```
python scripts/collect.py site/data.json
python -m http.server 8000 --directory site
```

Luego abrir http://localhost:8000. La recolección tarda de 3 a 4 minutos sin clave de la NVD.

## Llevarlo al sitio oficial

- **Archivos a publicar:** el contenido de `site/` más un `data.json` actualizado.
- **Actualización de datos:** programar `collect.py` cada 3 horas (cron, GitHub Actions u otro) y publicar el `data.json` resultante junto al sitio.
- **Cómo se actualiza hoy en GitHub:** la programación de GitHub (`schedule`) retrasa u omite corridas, así que `actualizar.yml` no depende de ella: cada corrida, al terminar, espera hasta completar la hora y ordena la siguiente con el permiso interno de la propia tarea (jobs `siguiente` y `respaldo`). Si existe una corrida más nueva en curso, la anterior no ordena nada, de modo que nunca hay dos cadenas. `vigia.yml` y cualquier cambio en `main` reinician la cadena si se detiene. Para detenerla: Actions > "Actualizar datos y publicar" > Disable workflow.
- **Espera sin usar máquina (opcional):** en Settings > Environments > `espera`, activar "Wait timer" con 50 minutos. Con ese ajuste GitHub retiene el job de relevo sin ocupar una máquina; sin él, la espera ocurre en la máquina del job.
- **Probar un relevo:** `gh workflow run actualizar.yml -f espera_min=3` ordena la siguiente corrida a los 3 minutos del inicio (o al terminar de publicar, si tarda más).
- **Clave de la NVD (opcional):** variable de entorno `NVD_API_KEY`. Es gratuita y acelera la recolección. No va dentro del código.
- **Integración:** como página propia o dentro de un `iframe`. El archivo no depende de ningún framework.
- **Dependencias externas en el navegador:** Chart.js 4.4.1 (cdnjs) y las fuentes Albert Sans y JetBrains Mono (Google Fonts). Se pueden alojar localmente.

## Personalización rápida

- **Textos e idiomas:** objeto `T` al inicio del script en `index.html`; cada clave tiene `[español, portugués, inglés]`.
- **Colores y tipografía:** variables CSS en el bloque `:root` (tema claro) y sus equivalentes de tema oscuro.
- **Tipografía de marca:** la guía de Vicarius usa Basier Square, que es comercial. Aquí se usa Albert Sans como alternativa libre; para cambiarla basta con cargar Basier Square y ajustar `--font`.
- **Enlace de demo:** `https://www.vicarius.io/request-a-demo`, usado en el botón final y en cada fila de la tabla.
- **Reglas de prioridad:** función `prio()` en `index.html`.
- **Dato incremental de los indicadores:** se arma en `renderPanorama()`; los conteos de 24 horas y de EPSS vienen del bloque `inc` de `data.json`.
- **Descarga de gráficas como imagen:** función `exportChart()` en `index.html`; añade logo, título, fuente y fecha a un PNG de 1600 px de ancho.
- **Comparativo anual:** funciones `cmpData()` y `renderCmp()` en `index.html`; los años comparados salen de `HIST_YEARS` en `collect.py`. Al cambiar de año, el recolector calcula solo el año que falte en `historico.json`.
- **Severidad (críticas, altas, etc.):** se cuenta con la puntuación CVSS disponible en cada CVE, de la NVD o del fabricante (función `scan()` en `collect.py`). El filtro `cvssV3Severity` de la NVD solo cuenta las puntuadas por la propia NVD y deja fuera la mayoría.
- **Año en curso por día:** el recolector lo recorre completo una vez por semana (`FULL=1` lo fuerza) y entre tanto arrastra el dato de la publicación anterior (`data.json` ya publicado, variable `PREV_DATA_URL` o el sitio de GitHub Pages del repositorio); los últimos 30 días se recalculan siempre.
- **Embudo, tasa por proveedor y calendario:** `renderExtras()` y `renderCal()` en `index.html`; salen de `exploits.anio`, `vendTasa`, `anual` y `diaPrev` en `data.json`.
- **Exportar por gráfica:** cada gráfica lleva imagen, CSV y enlace directo (`exportChart()`, `exportCsv()`); el enlace usa el `id` de la tarjeta (`#g-<canvas>`).
- **CVE por mes:** últimos 12 meses móviles (selector 6/12, `S.mRange`), con la variación frente al mes anterior en la base de cada barra (plugin `varPlugin` en `drawCharts()`); el mes en curso va atenuado y sin variación. Los meses de años anteriores salen de `hist.cve`.
- **Calendario:** su imagen se dibuja aparte en `calSnap()` porque no es una gráfica de Chart.js.
- **Países de la sección de ransomware:** lista `AMERICAS` en `collect.py` y objeto `REG` en `index.html`.

## Fuentes de datos

| Fuente | Uso |
|---|---|
| NVD (NIST), API 2.0 | CVE, CVSS, CPE, fechas |
| CISA KEV | Vulnerabilidades con explotación confirmada |
| EPSS (FIRST) | Probabilidad de explotación |
| SSVC (CISA Vulnrichment) | Explotación, automatización, impacto |
| Nuclei, Metasploit, Exploit-DB | Existencia de exploit público |
| ransomware.live | Conteos de víctimas por país y grupo |

## Pendientes antes de publicarlo como sitio oficial

- Revisar los términos de uso de ransomware.live y Exploit-DB para uso comercial.
- Validar con producto los textos de vRx, vRadar y vIntelligence del bloque final.
- Las ilustraciones de ese bloque son dibujos propios, no capturas del producto.
- Formulario de contacto: hoy el sitio enlaza a la página de demo; no captura datos.
- Las descripciones de las CVE vienen de la NVD, casi todas en inglés.
