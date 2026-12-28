# Priorización de vulnerabilidades

Sitio estático trilingüe (español, portugués, inglés) que cruza NVD, CISA KEV, EPSS y SSVC con señales de exploit público y asigna a cada vulnerabilidad una prioridad de P1 a P4.

Versión en línea: https://noelinares-svg.github.io/vulnerabilitiestrend/

## Estructura

| Ruta | Qué es |
|---|---|
| `site/index.html` | Página: HTML, estilos y metadatos (título, Open Graph, hreflang, JSON-LD) |
| `site/app.js` | Toda la lógica y los textos en los tres idiomas |
| `site/logo-*.svg`, `site/favicon*`, `site/apple-touch-icon.png` | Logo e íconos |
| `scripts/collect.py` | Recolector: descarga las fuentes y genera los archivos de datos (Python 3, sin dependencias externas) |
| `scripts/build.py` | Armado: copia `site/` a `_site/` y genera las páginas por CVE, la imagen de vista previa, el contenido sin JavaScript y la huella de `app.js`. Usa Pillow solo para la imagen |
| `scripts/prioridad.py` | Regla P1 a P4 con los umbrales por defecto. Es la misma de `basePrio()` en `app.js`: si cambia una, cambia la otra |
| `scripts/historico.json` | Años ya cerrados (los nueve anteriores): CVE por mes y severidad; del año anterior guarda además el detalle por día y por proveedor. Se calcula una vez con `HIST_ONLY=1 python scripts/collect.py x.json` |
| `.github/workflows/actualizar.yml` | Recolecta, arma, publica en GitHub Pages y ordena la siguiente corrida para una hora después (se relanza sola) |
| `.github/workflows/vigia.yml` | Respaldo programado: reinicia la cadena de `actualizar.yml` si se detuvo |

## Archivos de datos (los genera `collect.py`, no se guardan en el repositorio)

| Archivo | Contenido | Cuándo lo pide el sitio |
|---|---|---|
| `data.json` (~340 KB) | Resumen: indicadores, catálogo KEV, EPSS, series anuales, ransomware, cifras del día | Al cargar |
| `filas.json` (~800 KB) | Lista priorizada de los últimos 30 días | Al cargar, en paralelo |
| `detalle/00.json` a `31.json` | Ficha de cada CVE (descripción, CWE, versiones, aviso, acción de CISA), repartida por el número de la CVE módulo 32 | Al abrir una fila o exportar la tabla |
| `epss_alto.json` | CVE con EPSS de 10 % o más | Al buscar una CVE que no está en la lista |
| `validacion.json` | Primera prioridad (P2 o P3) de cada CVE sin explotación confirmada, por mes | No lo pide el sitio; lo arrastra el recolector entre corridas |

El esquema campo por campo está en la sección "Datos y esquema" del propio sitio (textos `da_1` a `da_5` en `app.js`).

## Cómo funciona

1. `collect.py` consulta las fuentes públicas y escribe los archivos de datos en `site/`.
2. `build.py` copia `site/` a `_site/` y genera `cve/CVE-….html` (una página por cada CVE del KEV o P1), `og.png` y el bloque sin JavaScript de `index.html`.
3. `app.js` lee los datos y dibuja indicadores, gráficos y tabla en el navegador.
4. No hay servidor ni base de datos: cualquier hosting de archivos estáticos sirve. Se publica `_site/`.

## Probarlo en un equipo

```
python scripts/collect.py site/data.json
pip install pillow
python scripts/build.py site _site
python -m http.server 8000 --directory _site
```

Luego abrir http://localhost:8000. La recolección tarda de 3 a 5 minutos sin clave de la NVD. `site/` también funciona sin armar (sin páginas por CVE ni imagen de vista previa).

## Buscadores, dirección pública y enlaces de campaña

- **Indexación apagada (Beta):** `index.html` y las páginas por CVE llevan `<meta name="robots" content="noindex">`. Para permitir buscadores: `INDEXAR=1 python scripts/build.py site _site` (quita la etiqueta y genera `sitemap.xml`).
- **Dirección pública:** la plantilla usa la de GitHub Pages. Al migrar, `SITE_URL=https://dominio/ruta/ python scripts/build.py …` la reemplaza en canonical, hreflang, Open Graph y JSON-LD.
- **Idioma y estado en la URL:** `?lang=es|pt|en`; la lista guarda filtros y fila abierta en `#lista?p=P1&kev=1&cve=CVE-…`.
- **UTM del botón de demo:** función `DEMO()` al inicio de `app.js` y constante `DEMO` en `build.py`.

## Llevarlo al sitio oficial

- **Archivos a publicar:** el contenido de `_site/` (lo que produce `build.py` después de `collect.py`).
- **Actualización de datos:** programar `collect.py` seguido de `build.py` (cron, GitHub Actions u otro) y publicar `_site/`. El recolector lee la publicación anterior (`PREV_DATA_URL` apunta al `data.json` publicado) para arrastrar el barrido anual y el registro de validación.
- **Cómo se actualiza hoy en GitHub:** la programación de GitHub (`schedule`) retrasa u omite corridas, así que `actualizar.yml` no depende de ella: cada corrida, al terminar, espera hasta completar la hora y ordena la siguiente con el permiso interno de la propia tarea (jobs `siguiente` y `respaldo`). Si existe una corrida más nueva en curso, la anterior no ordena nada, de modo que nunca hay dos cadenas. `vigia.yml` y cualquier cambio en `main` reinician la cadena si se detiene. Para detenerla: Actions > "Actualizar datos y publicar" > Disable workflow.
- **Espera sin usar máquina (opcional):** en Settings > Environments > `espera`, activar "Wait timer" con 50 minutos. Con ese ajuste GitHub retiene el job de relevo sin ocupar una máquina; sin él, la espera ocurre en la máquina del job.
- **Probar un relevo:** `gh workflow run actualizar.yml -f espera_min=3` ordena la siguiente corrida a los 3 minutos del inicio (o al terminar de publicar, si tarda más).
- **Clave de la NVD (opcional):** variable de entorno `NVD_API_KEY`. Es gratuita y acelera la recolección. No va dentro del código.
- **Integración:** como página propia o dentro de un `iframe`. El archivo no depende de ningún framework.
- **Dependencias externas en el navegador:** Chart.js 4.4.1 (cdnjs) y las fuentes Geist y Geist Mono (Google Fonts). Se pueden alojar localmente.

## Personalización rápida

- **Textos e idiomas:** objeto `T` al inicio del script en `index.html`; cada clave tiene `[español, portugués, inglés]`.
- **Diseño:** sigue el sistema visual de vicarius.io (fondo blanco, tinta `#24273E`, marca `#4C51F0`, secciones índigo `#222273`). `site/wolf-bg.svg` y `site/bg-grid.svg` son los fondos del encabezado.
- **Colores y tipografía:** variables CSS en el bloque `:root` (tema claro) y sus equivalentes de tema oscuro. El tema claro es el predefinido; el oscuro solo se activa con el botón, que pone `data-tema="dark"` en `<html>`.
- **Tipografía de marca:** la guía de Vicarius usa Basier Square, que es comercial. Aquí `--font` y `--mono` nombran primero Basier Square y Basier Mono y usan Geist y Geist Mono como alternativa libre: donde las Basier estén cargadas (la web de Vicarius) se aplican solas.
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

## Conteo de visitas (sitio temporal en GitHub Pages)

Sin cuentas, claves ni cookies: se apoya en el contador de descargas que GitHub lleva por cada archivo de una versión ("release").

- `site/app.js` (bloque `CONTADOR`) pide `v.txt` de la versión `contador` en cada página abierta y `u.txt` de la versión `contador-u` una vez al día (UTC) por navegador. Las páginas por CVE llevan el mismo bloque. Solo actúa en `*.github.io`; en otro dominio no hace nada.
- `scripts/build.py` lee los dos contadores en cada corrida y guarda el acumulado del día en `visitas.json` (con copia `visitas.bak.json`). El historial se arrastra de la publicación anterior; el total vive en GitHub.
- `site/visitas.html` muestra las cifras. No está enlazada desde el sitio y lleva `noindex`, pero cualquiera que tenga la dirección puede verla.
- GitHub actualiza las cifras unos 10 minutos después de cada visita y no documenta cómo lleva la cuenta: sirven como aproximación.
- `?contar=no` en la dirección del sitio deja de contar ese navegador; `?contar=si` lo vuelve a contar.
- **No borrar** las versiones `contador` y `contador-u` ni sus archivos: se perdería el conteo. El `u.txt` que quedó en `contador` es de la prueba de instalación y no se usa.
