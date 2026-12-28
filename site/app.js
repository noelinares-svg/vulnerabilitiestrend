"use strict";
/* ---------- Textos: [es, pt, en] ---------- */
const T={
th_ps:["Prio.","Prio.","Prio."],th_date:["Fecha","Data","Date"],th_cvep:["CVE, producto y motivo","CVE, produto e motivo","CVE, product and reason"],th_due:["Límite CISA","Prazo CISA","CISA due date"],due_over:["Vencida","Vencido","Overdue"],
due_tip:["Fecha que CISA fija a las agencias federales de EE. UU. para remediar. Sirve de referencia.","Data que a CISA define para as agências federais dos EUA remediarem. Serve de referência.","Date CISA sets for US federal agencies to remediate. Use it as a reference."],
n_res:["{n} resultados","{n} resultados","{n} results"],n_res1:["1 resultado","1 resultado","1 result"],f_rm:["Quitar filtro: {f}","Remover filtro: {f}","Remove filter: {f}"],b_filt:["Filtros","Filtros","Filters"],pp_l:["Filas","Linhas","Rows"],p_tabs:["Filtrar por prioridad","Filtrar por prioridade","Filter by priority"],
dl_kev:["En KEV desde","No KEV desde","In KEV since"],dl_rw_y:["Uso conocido en campañas","Uso conhecido em campanhas","Known use in campaigns"],b_cpcve:["Copiar CVE","Copiar CVE","Copy CVE"],
vrx_line:["Con vRx la remedias fácil: parche, script o protección sin parche, con menos carga operativa para tu equipo.","Com vRx você remedia fácil: patch, script ou proteção sem patch, com menos carga operacional para sua equipe.","With vRx remediation is easy: patch, script or patchless protection, with less operational load on your team."],
hoy_rate:["CVE nuevas al día en {m}, en promedio","CVE novas por dia em {m}, em média","new CVEs a day in {m}, on average"],u_day:["/día","/dia","/day"],
hv_pub:["CVE publicadas en {m}","CVE publicadas em {m}","CVEs published in {m}"],hv_p1:["Prioridad 1 en los últimos 30 días","Prioridade 1 nos últimos 30 dias","Priority 1 in the last 30 days"],hv_last:["Última entrada al KEV","Última entrada no KEV","Latest KEV entry"],hv_see:["Ver en la lista","Ver na lista","See it in the list"],
ft_c1:["Secciones","Seções","Sections"],ft_c2:["Plataforma","Plataforma","Platform"],ft_pr:["Precios","Preços","Pricing"],ft_pp:["Programa de partners","Programa de parceiros","Partner program"],ft_pv:["Política de privacidad","Política de privacidade","Privacy Policy"],ft_tm:["Términos de uso","Termos de uso","Terms of Use"],ft_cp:["Copyright © Vicarius. Todos los derechos reservados {y}.","Copyright © Vicarius. Todos os direitos reservados {y}.","Copyright © Vicarius. All rights reserved {y}."],
nav_pan:["Panorama","Panorama","Overview"],nav_cmp:["Comparativo","Comparativo","Year over year"],nav_dat:["Datos","Dados","Data"],skip:["Saltar al contenido","Ir para o conteúdo","Skip to content"],
cmp_eye:["Sección 2","Seção 2","Section 2"],cmp_h:["Comparativo anual","Comparativo anual","Year-over-year comparison"],
cmp_p:["Cuatro años lado a lado para ver hacia dónde va la tendencia, con la variación frente al año anterior.","Quatro anos lado a lado para ver para onde vai a tendência, com a variação em relação ao ano anterior.","Four years side by side to see where the trend is heading, with the change against the previous year."],
cmp_ytd:["Mismo período","Mesmo período","Same period"],cmp_full:["Año completo","Ano completo","Full year"],
cmp_ind:["Indicador","Indicador","Indicator"],cmp_part:["parcial","parcial","partial"],cmp_rng:["{a} a {b}","{a} a {b}","{a} to {b}"],cmp_all:["12 meses","12 meses","12 months"],
cm_cve:["CVE publicadas","CVE publicadas","CVEs published"],cm_crit:["CVE críticas","CVE críticas","Critical CVEs"],cm_crit_s:["CVSS de 9 o más","CVSS de 9 ou mais","CVSS of 9 or higher"],
cm_kev:["Entradas al KEV","Entradas no KEV","KEV entries"],cm_kev_s:["explotación confirmada","exploração confirmada","confirmed exploitation"],
cm_krw:["KEV usadas en ransomware","KEV usadas em ransomware","KEV used in ransomware"],cm_zero:["Entradas de día cero","Entradas de dia zero","Zero-day entries"],cm_zero_s:["explotadas al publicarse o antes","exploradas na publicação ou antes","exploited on or before publication"],
cm_med:["Mediana de días hasta KEV","Mediana de dias até o KEV","Median days to KEV"],cm_med_s:["menos días es explotación más rápida","menos dias é exploração mais rápida","fewer days means faster exploitation"],
cm_rw:["Víctimas de ransomware","Vítimas de ransomware","Ransomware victims"],cm_rw_s:["las Américas","Américas","the Americas"],
cmp_note_ytd:["Mismo período: de enero al último mes completo ({m}) de cada año, para comparar {y} en igualdad de condiciones.","Mesmo período: de janeiro ao último mês completo ({m}) de cada ano, para comparar {y} em igualdade de condições.","Same period: January through the last complete month ({m}) of each year, so {y} is compared like for like."],
cmp_note_full:["Año completo: {y} va hasta el corte de datos, por eso no muestra variación.","Ano completo: {y} vai até o corte de dados, por isso não mostra variação.","Full year: {y} runs to the data cut, so no change is shown for it."],
cmp_ch:["Tendencia mes a mes","Tendência mês a mês","Month-by-month trend"],cmp_cs:["Una línea por año. El mes en curso de {y} está incompleto.","Uma linha por ano. O mês em curso de {y} está incompleto.","One line per year. The current month of {y} is incomplete."],
cmp_acc:["Acumulado","Acumulado","Cumulative"],cmp_mon:["Mensual","Mensal","Monthly"],
pl_cmp_up:["<b>En pocas palabras:</b> entre enero y {m}, {y} acumula {v} en {k}: {p} más que en el mismo período de {y0}.","<b>Em poucas palavras:</b> entre janeiro e {m}, {y} acumula {v} em {k}: {p} a mais que no mesmo período de {y0}.","<b>In short:</b> from January to {m}, {y} totals {v} for {k}: {p} more than the same period of {y0}."],
pl_cmp_dn:["<b>En pocas palabras:</b> entre enero y {m}, {y} acumula {v} en {k}: {p} menos que en el mismo período de {y0}.","<b>Em poucas palavras:</b> entre janeiro e {m}, {y} acumula {v} em {k}: {p} a menos que no mesmo período de {y0}.","<b>In short:</b> from January to {m}, {y} totals {v} for {k}: {p} less than the same period of {y0}."],
cmp_critcav:["La severidad usa la puntuación CVSS disponible en cada CVE, de la NVD o del fabricante; las más recientes pueden no tener puntuación todavía.","A severidade usa a pontuação CVSS disponível em cada CVE, da NVD ou do fabricante; as mais recentes podem ainda não ter pontuação.","Severity uses the CVSS score available on each CVE, from NVD or the vendor; the most recent ones may not be scored yet."],
cmp_rwcav:["En ransomware, parte del crecimiento se debe a que la fuente rastrea hoy más sitios de filtración que en años anteriores.","Em ransomware, parte do crescimento se deve a que a fonte rastreia hoje mais sites de vazamento que em anos anteriores.","For ransomware, part of the growth comes from the source tracking more leak sites today than in earlier years."],
nav_list:["Lista priorizada","Lista priorizada","Prioritized list"],nav_sum:["Resúmenes","Resumos","Summaries"],nav_reg:["Ransomware","Ransomware","Ransomware"],nav_met:["Metodología","Metodologia","Methodology"],
hero_eye:["Inteligencia de vulnerabilidades","Inteligência de vulnerabilidades","Vulnerability intelligence"],
hero_h1:["Qué se está explotando <b>y qué parchear primero</b>","O que está sendo explorado <b>e o que corrigir primeiro</b>","What is being exploited <b>and what to patch first</b>"],
hero_lead:["Cruce de NVD, CISA KEV, EPSS y SSVC con señales de exploit público. Cada vulnerabilidad recibe una prioridad de P1 a P4 con el motivo a la vista.","Cruzamento de NVD, CISA KEV, EPSS e SSVC com sinais de exploit público. Cada vulnerabilidade recebe uma prioridade de P1 a P4 com o motivo à vista.","NVD, CISA KEV, EPSS and SSVC combined with public exploit signals. Every vulnerability gets a P1 to P4 priority with the reason shown."],
loading:["Cargando datos…","Carregando dados…","Loading data…"],
load_err:["No se pudieron cargar los datos. Recarga la página.","Não foi possível carregar os dados. Recarregue a página.","Data could not be loaded. Reload the page."],
chip_cut:["Corte de datos: {d} UTC{l}","Corte de dados: {d} UTC{l}","Data cut: {d} UTC{l}"],chip_loc:[" · {h} hora local"," · {h} hora local"," · {h} local time"],chip_epss:["EPSS del {d}","EPSS de {d}","EPSS for {d}"],chip_kev:["Catálogo KEV {v}","Catálogo KEV {v}","KEV catalog {v}"],chip_auto:["Actualización automática cada 3 horas","Atualização automática a cada 3 horas","Updates automatically every 3 hours"],chip_old:["Datos con {h} horas de antigüedad","Dados com {h} horas de defasagem","Data is {h} hours old"],
theme_d:["Tema oscuro","Tema escuro","Dark theme"],theme_l:["Tema claro","Tema claro","Light theme"],
pan_eye:["Sección 1","Seção 1","Section 1"],pan_h:["Panorama del año","Panorama do ano","The year at a glance"],
pan_p:["Cómo va {y}: cuánto se publica, cuánto de eso se explota y con qué rapidez.","Como vai {y}: quanto se publica, quanto disso é explorado e com que rapidez.","How {y} is going: how much is published, how much of it gets exploited, and how fast."],
k_nvd:["CVE publicadas en NVD en {y}","CVE publicadas na NVD em {y}","CVEs published in NVD in {y}"],k_kev:["Agregadas al KEV en {y}","Adicionadas ao KEV em {y}","Added to KEV in {y}"],k_rw:["De ellas, usadas en ransomware","Delas, usadas em ransomware","Of those, used in ransomware"],k_kevy:["CVE de {y} que ya están en KEV","CVE de {y} que já estão no KEV","{y} CVEs already in KEV"],k_med:["Mediana de días de publicación a KEV","Mediana de dias da publicação ao KEV","Median days from publication to KEV"],k_zero:["Entradas al KEV de día cero","Entradas no KEV de dia zero","Zero-day KEV entries"],k_e10:["CVE con EPSS de 10 % o más","CVE com EPSS de 10 % ou mais","CVEs with EPSS of 10% or more"],
c_month_h:["CVE publicadas por mes","CVE publicadas por mês","CVEs published per month"],c_month_s:["Barras: total en NVD, con la variación frente al mes anterior. Línea: entradas nuevas al KEV ese mes.","Barras: total na NVD, com a variação em relação ao mês anterior. Linha: novas entradas no KEV no mês.","Bars: NVD total, with the change versus the previous month. Line: new KEV entries that month."],
s_nvd:["CVE en NVD","CVE na NVD","CVEs in NVD"],s_kev:["Entradas al KEV","Entradas no KEV","KEV entries"],
pl_month:["<b>En pocas palabras:</b> de {a} a {b} se publicaron {n} CVE y solo {k} entraron al catálogo de explotación activa: {pct} de lo publicado. La lista corta es la que importa.","<b>Em poucas palavras:</b> de {a} a {b} foram publicadas {n} CVE e apenas {k} entraram no catálogo de exploração ativa: {pct} do publicado. A lista curta é a que importa.","<b>In short:</b> from {a} to {b}, {n} CVEs were published and only {k} entered the actively exploited catalog: {pct} of what was published. The short list is the one that matters."],
c_epss_h:["Probabilidad de explotación (EPSS)","Probabilidade de exploração (EPSS)","Exploitation probability (EPSS)"],c_epss_s:["Distribución del puntaje del {d} sobre {n} CVE.","Distribuição da pontuação de {d} sobre {n} CVE.","Score distribution for {d} across {n} CVEs."],
b0:["Menos de 1 %","Menos de 1 %","Under 1%"],b1:["1 % a 10 %","1 % a 10 %","1% to 10%"],b2:["10 % a 50 %","10 % a 50 %","10% to 50%"],b3:["50 % o más","50 % ou mais","50% or more"],
pl_epss:["<b>En pocas palabras:</b> {pct} de todas las CVE tiene menos de 1 % de probabilidad de ser explotada en 30 días. Solo {n} superan el 10 %.","<b>Em poucas palavras:</b> {pct} de todas as CVE têm menos de 1 % de probabilidade de exploração em 30 dias. Apenas {n} passam de 10 %.","<b>In short:</b> {pct} of all CVEs have under a 1% chance of exploitation in 30 days. Only {n} exceed 10%."],
c_speed_h:["Entradas al KEV por mes y velocidad","Entradas no KEV por mês e velocidade","KEV entries per month and speed"],c_speed_s:["Días entre la publicación de la CVE y su entrada al KEV.","Dias entre a publicação da CVE e sua entrada no KEV.","Days between CVE publication and KEV entry."],
v0:["Día cero","Dia zero","Zero day"],v1:["1 a 7 días","1 a 7 dias","1 to 7 days"],v2:["8 a 30 días","8 a 30 dias","8 to 30 days"],v3:["31 a 365 días","31 a 365 dias","31 to 365 days"],v4:["Más de un año","Mais de um ano","Over a year"],
pl_speed:["<b>En pocas palabras:</b> de las entradas de {y}, {a} ya se explotaban el día de su publicación o antes, y {b} entraron en la primera semana.","<b>Em poucas palavras:</b> das entradas de {y}, {a} já eram exploradas no dia da publicação ou antes, e {b} entraram na primeira semana.","<b>In short:</b> of the {y} entries, {a} were already exploited on or before publication day, and {b} entered within the first week."],
c_vend_h:["Proveedores con más entradas al KEV en el año","Fornecedores com mais entradas no KEV no ano","Vendors with most KEV entries this year"],c_vend_s:["En naranja, las usadas en campañas de ransomware.","Em laranja, as usadas em campanhas de ransomware.","In orange, those used in ransomware campaigns."],
s_rw:["Con ransomware","Com ransomware","With ransomware"],s_norw:["Sin ransomware conocido","Sem ransomware conhecido","No known ransomware"],
c_tte_h:["Tiempo hasta la explotación","Tempo até a exploração","Time to exploitation"],c_tte_s:["Entradas al KEV desde {y} de CVE publicadas desde 2021, por trimestre. Punto: mediana de días. Barra: del percentil 25 al 75. Escala logarítmica; 0 es explotación el día de la publicación o antes.","Entradas no KEV desde {y} de CVE publicadas desde 2021, por trimestre. Ponto: mediana de dias. Barra: do percentil 25 ao 75. Escala logarítmica; 0 é exploração no dia da publicação ou antes.","KEV entries since {y} for CVEs published since 2021, by quarter. Dot: median days. Bar: 25th to 75th percentile. Logarithmic scale; 0 means exploited on or before publication day."],
s_iqr:["Percentil 25 a 75","Percentil 25 a 75","25th to 75th percentile"],s_med:["Mediana (días)","Mediana (dias)","Median (days)"],q:["T","T","Q"],
pl_tte:["<b>En pocas palabras:</b> en el último trimestre la mediana fue de {m} días. El ingreso al KEV es una cota superior: la explotación real empieza antes de que CISA la registre.","<b>Em poucas palavras:</b> no último trimestre a mediana foi de {m} dias. A entrada no KEV é um limite superior: a exploração real começa antes do registro da CISA.","<b>In short:</b> the median for the latest quarter was {m} days. KEV entry is an upper bound: real exploitation starts before CISA records it."],
c_chg_h:["Mayores cambios de EPSS en 7 días","Maiores mudanças de EPSS em 7 dias","Largest EPSS changes in 7 days"],c_chg_s:["CVE con EPSS de 10 % o más, antes o ahora.","CVE com EPSS de 10 % ou mais, antes ou agora.","CVEs with EPSS of 10% or more, before or now."],
c_top_h:["Mayor EPSS entre las CVE de {y}","Maior EPSS entre as CVE de {y}","Highest EPSS among {y} CVEs"],c_top_s:["Las diez CVE con identificador de {y} con más probabilidad de explotación hoy.","As dez CVE com identificador de {y} com maior probabilidade de exploração hoje.","The ten CVEs with a {y} identifier most likely to be exploited today."],
c_last_h:["Últimas entradas al KEV","Últimas entradas no KEV","Latest KEV entries"],c_last_s:["Las diez más recientes. Entran directo a P1.","As dez mais recentes. Entram direto em P1.","The ten most recent. They go straight to P1."],
pctl:["percentil {p}","percentil {p}","percentile {p}"],added:["alta {d}","inclusão {d}","added {d}"],
ls_eye:["Sección 3","Seção 3","Section 3"],ls_h:["Lista priorizada","Lista priorizada","Prioritized list"],
ls_p:["CVE publicadas entre el {a} y el {b} ({n} en total), ordenadas por lo que conviene atender primero.","CVE publicadas entre {a} e {b} ({n} no total), ordenadas pelo que convém tratar primeiro.","CVEs published between {a} and {b} ({n} in total), ordered by what to handle first."],
k_per:["CVE en el período","CVE no período","CVEs in the period"],k_inkev:["En CISA KEV","No CISA KEV","In CISA KEV"],k_p1:["Prioridad 1","Prioridade 1","Priority 1"],k_p2:["Prioridad 2","Prioridade 2","Priority 2"],k_crit:["CVSS crítico (9 a 10)","CVSS crítico (9 a 10)","Critical CVSS (9 to 10)"],k_x:["Con exploit público","Com exploit público","With public exploit"],
c_day_h:["Vulnerabilidades por día","Vulnerabilidades por dia","Vulnerabilities per day"],c_day_s:["Apiladas por prioridad con los umbrales actuales.","Empilhadas por prioridade com os limites atuais.","Stacked by priority with the current thresholds."],
c_heat_h:["Probabilidad frente a severidad","Probabilidade versus severidade","Probability versus severity"],c_heat_s:["Pulsa una celda para filtrar la tabla.","Toque em uma célula para filtrar a tabela.","Select a cell to filter the table."],
nocvss:["Sin CVSS","Sem CVSS","No CVSS"],
c_prod_h:["Productos más afectados","Produtos mais afetados","Most affected products"],c_prod_s:["Según CPE de NVD. {pct} de las CVE listadas ya tiene producto asignado.","Segundo CPE da NVD. {pct} das CVE listadas já têm produto atribuído.","From NVD CPE. {pct} of listed CVEs already have a product assigned."],
c_ctx_h:["Ajusta a tu entorno","Ajuste ao seu ambiente","Fit to your environment"],c_ctx_s:["Los umbrales y el contexto recalculan toda la sección.","Os limites e o contexto recalculam toda a seção.","Thresholds and context recalculate the whole section."],
f_crit:["Criticidad del activo","Criticidade do ativo","Asset criticality"],o_std:["Estándar","Padrão","Standard"],o_hi:["Crítico","Crítico","Critical"],o_lo:["No crítico","Não crítico","Non-critical"],
f_exp:["Exposición","Exposição","Exposure"],o_na:["Sin especificar","Não especificada","Unspecified"],o_net:["Expuesto a internet","Exposto à internet","Internet-facing"],o_int:["Solo interno","Somente interno","Internal only"],
lb_t1:["Umbral EPSS para P1: {v} %","Limite EPSS para P1: {v} %","EPSS threshold for P1: {v}%"],lb_t2:["Umbral EPSS para P2: {v} %","Limite EPSS para P2: {v} %","EPSS threshold for P2: {v}%"],
ctx_note:["El contexto mueve la prioridad <b>un nivel como máximo</b>. P1 no cambia, nada sube a P1 solo por contexto y las CVE con señales de explotación no bajan.","O contexto move a prioridade <b>no máximo um nível</b>. P1 não muda, nada sobe para P1 só pelo contexto e as CVE com sinais de exploração não descem.","Context moves priority by <b>one level at most</b>. P1 never changes, nothing reaches P1 on context alone, and CVEs with exploitation signals are never lowered."],
f_search:["Buscar CVE, proveedor o producto","Buscar CVE, fornecedor ou produto","Search CVE, vendor or product"],f_prio:["Prioridad","Prioridade","Priority"],o_allp:["Todas","Todas","All"],f_sev:["Severidad","Severidade","Severity"],o_alls:["Toda severidad","Toda severidade","Any severity"],o_nocvss:["Sin CVSS","Sem CVSS","No CVSS"],
f_kev:["Solo KEV","Somente KEV","KEV only"],f_x:["Con exploit público","Com exploit público","With public exploit"],f_chg:["EPSS cambió en 7 días","EPSS mudou em 7 dias","EPSS changed in 7 days"],
b_reset:["Limpiar filtros","Limpar filtros","Clear filters"],b_copy:["Copiar tabla","Copiar tabela","Copy table"],b_csv:["Descargar CSV","Baixar CSV","Download CSV"],b_prev:["Anterior","Anterior","Previous"],b_next:["Siguiente","Próxima","Next"],b_copysum:["Copiar resumen","Copiar resumo","Copy summary"],
th_p:["Prioridad","Prioridade","Priority"],th_cve:["CVE","CVE","CVE"],th_pub:["Publicada","Publicada","Published"],th_cvss:["CVSS","CVSS","CVSS"],th_epss:["EPSS","EPSS","EPSS"],th_sig:["Señales","Sinais","Signals"],th_prod:["Proveedor y producto","Fornecedor e produto","Vendor and product"],th_why:["Motivo","Motivo","Reason"],th_desc:["Descripción","Descrição","Description"],
pg:["{a} a {b} de {n}","{a} a {b} de {n}","{a} to {b} of {n}"],none:["Ninguna CVE coincide con los filtros.","Nenhuma CVE corresponde aos filtros.","No CVE matches the filters."],
ls_note:["La tabla lista todas las P1 a P3 y las P4 con alguna señal ({a}). Las demás P4 ({b}) se cuentan en los indicadores pero no se listan.","A tabela lista todas as P1 a P3 e as P4 com algum sinal ({a}). As demais P4 ({b}) são contadas nos indicadores, mas não listadas.","The table lists every P1 to P3 and the P4s with some signal ({a}). The remaining P4s ({b}) are counted in the indicators but not listed."],
r_kev:["Está en CISA KEV: se explota activamente.","Está no CISA KEV: é explorada ativamente.","Listed in CISA KEV: actively exploited."],r_ssvca:["SSVC de CISA reporta explotación activa.","O SSVC da CISA reporta exploração ativa.","CISA SSVC reports active exploitation."],r_e1:["EPSS de {e} supera el umbral de P1 ({t} %).","EPSS de {e} supera o limite de P1 ({t} %).","EPSS of {e} exceeds the P1 threshold ({t}%)."],r_e2:["EPSS de {e} supera el umbral de P2 ({t} %).","EPSS de {e} supera o limite de P2 ({t} %).","EPSS of {e} exceeds the P2 threshold ({t}%)."],r_c9:["CVSS de {c} con EPSS de 1 % o más.","CVSS de {c} com EPSS de 1 % ou mais.","CVSS of {c} with EPSS of 1% or more."],r_ssvcp:["SSVC: prueba de concepto pública y explotación automatizable.","SSVC: prova de conceito pública e exploração automatizável.","SSVC: public proof of concept and automatable exploitation."],r_c7:["CVSS de {c} (alto o crítico) sin señales de explotación.","CVSS de {c} (alto ou crítico) sem sinais de exploração.","CVSS of {c} (high or critical) with no exploitation signals."],r_p90:["Percentil EPSS de 90 o más.","Percentil EPSS de 90 ou mais.","EPSS percentile of 90 or higher."],r_rest:["Sin señales de explotación ni severidad alta: mantenimiento de rutina.","Sem sinais de exploração nem severidade alta: manutenção de rotina.","No exploitation signals or high severity: routine maintenance."],
r_up:["Subió un nivel por el contexto elegido.","Subiu um nível pelo contexto escolhido.","Raised one level by the selected context."],r_dn:["Bajó un nivel por el contexto elegido.","Desceu um nível pelo contexto escolhido.","Lowered one level by the selected context."],
x_n:["Nuclei","Nuclei","Nuclei"],x_m:["Metasploit","Metasploit","Metasploit"],x_e:["Exploit-DB","Exploit-DB","Exploit-DB"],rw:["Ransomware","Ransomware","Ransomware"],
ssvc_l:["SSVC: explotación {e}, automatizable {a}, impacto técnico {t}.","SSVC: exploração {e}, automatizável {a}, impacto técnico {t}.","SSVC: exploitation {e}, automatable {a}, technical impact {t}."],
se_A:["activa","ativa","active"],se_P:["con prueba de concepto","com prova de conceito","proof of concept"],se_N:["ninguna","nenhuma","none"],sa_Y:["sí","sim","yes"],sa_N:["no","não","no"],st_T:["total","total","total"],st_P:["parcial","parcial","partial"],
d7:["Cambio de EPSS en 7 días: {d} puntos.","Mudança de EPSS em 7 dias: {d} pontos.","EPSS change in 7 days: {d} points."],
orig:["Texto original de la fuente (en inglés).","Texto original da fonte (em inglês).","Original source text."],nodesc:["Sin descripción en la fuente.","Sem descrição na fonte.","No description from the source."],
see_nvd:["Ver en NVD","Ver na NVD","View in NVD"],see_vrx:["Remediar con vRx","Remediar com vRx","Remediate with vRx"],
sm_eye:["Sección 4","Seção 4","Section 4"],sm_h:["Resúmenes para compartir","Resumos para compartilhar","Summaries to share"],sm_p:["Listos para pegar en un correo o un chat. Usan días completos en UTC.","Prontos para colar em um e-mail ou chat. Usam dias completos em UTC.","Ready to paste into an email or chat. They use full UTC days."],
sm_d:["Último día completo","Último dia completo","Latest full day"],sm_w:["Últimos 7 días","Últimos 7 dias","Last 7 days"],
sum_t:["Vulnerabilidades · {a}","Vulnerabilidades · {a}","Vulnerabilities · {a}"],sum_r:["{a} a {b}","{a} a {b}","{a} to {b}"],
sum_1:["Publicadas en NVD: {n}","Publicadas na NVD: {n}","Published in NVD: {n}"],sum_2:["Críticas (CVSS 9 o más): {n}","Críticas (CVSS 9 ou mais): {n}","Critical (CVSS 9 or higher): {n}"],sum_3:["Nuevas en CISA KEV: {n}","Novas no CISA KEV: {n}","New in CISA KEV: {n}"],sum_4:["Prioridad 1: {a} · Prioridad 2: {b}","Prioridade 1: {a} · Prioridade 2: {b}","Priority 1: {a} · Priority 2: {b}"],sum_5:["Atender primero:","Tratar primeiro:","Handle first:"],sum_6:["Fuente: NVD, CISA KEV, EPSS, SSVC. Corte {d} UTC.","Fonte: NVD, CISA KEV, EPSS, SSVC. Corte {d} UTC.","Source: NVD, CISA KEV, EPSS, SSVC. Cut {d} UTC."],sum_none:["Sin P1 ni P2 en el intervalo.","Sem P1 nem P2 no intervalo.","No P1 or P2 in the interval."],
rg_eye:["Sección 5","Seção 5","Section 5"],rg_h:["Ransomware en las Américas","Ransomware nas Américas","Ransomware in the Americas"],rg_p:["Organizaciones publicadas en sitios de filtración en {y}, por país. Son conteos de lo que los grupos anuncian, no el total de incidentes.","Organizações publicadas em sites de vazamento em {y}, por país. São contagens do que os grupos anunciam, não o total de incidentes.","Organizations posted on leak sites in {y}, by country. These are counts of what groups announce, not total incidents."],
rg_all:["Todas las Américas","Todas as Américas","All the Americas"],rg_na:["Norteamérica","América do Norte","North America"],rg_ca:["Centroamérica y el Caribe","América Central e Caribe","Central America and the Caribbean"],rg_sa:["Sudamérica","América do Sul","South America"],
rg_k1:["Víctimas publicadas en {y}","Vítimas publicadas em {y}","Victims posted in {y}"],rg_k2:["Países con víctimas","Países com vítimas","Countries with victims"],rg_k3:["Grupo más activo","Grupo mais ativo","Most active group"],rg_k4:["Mes con más publicaciones","Mês com mais publicações","Month with most postings"],
rg_rank:["Víctimas por país","Vítimas por país","Victims by country"],rg_pick:["Pulsa un país para ver su detalle. Pulsa de nuevo para volver a la región.","Toque em um país para ver o detalhe. Toque de novo para voltar à região.","Select a country for its detail. Select again to return to the region."],
rg_n:["víctimas publicadas","vítimas publicadas","victims posted"],rg_g:["Grupos más activos","Grupos mais ativos","Most active groups"],rg_m:["Publicaciones por mes","Publicações por mês","Postings by month"],rg_no:["Sin víctimas publicadas en el año.","Sem vítimas publicadas no ano.","No victims posted this year."],
mt_eye:["Sección 6","Seção 6","Section 6"],mt_h:["Metodología","Metodologia","Methodology"],mt_p:["Un árbol de decisión de preguntas de sí o no. La primera respuesta afirmativa define la prioridad.","Uma árvore de decisão de perguntas de sim ou não. A primeira resposta afirmativa define a prioridade.","A decision tree of yes or no questions. The first yes sets the priority."],
ru1:["Atender ya","Tratar já","Act now"],ru2:["Prioridad alta","Prioridade alta","High priority"],ru3:["Planificada","Planejada","Planned"],ru4:["Rutina","Rotina","Routine"],
ru1a:["Está en CISA KEV","Está no CISA KEV","Listed in CISA KEV"],ru1b:["SSVC con explotación activa","SSVC com exploração ativa","SSVC with active exploitation"],ru1c:["EPSS igual o mayor al umbral de P1","EPSS igual ou maior que o limite de P1","EPSS at or above the P1 threshold"],
ru2a:["EPSS igual o mayor al umbral de P2","EPSS igual ou maior que o limite de P2","EPSS at or above the P2 threshold"],ru2b:["CVSS de 9 o más con EPSS de 1 % o más","CVSS de 9 ou mais com EPSS de 1 % ou mais","CVSS 9 or higher with EPSS of 1% or more"],ru2c:["SSVC con prueba de concepto y explotación automatizable","SSVC com prova de conceito e exploração automatizável","SSVC with proof of concept and automatable exploitation"],
ru3a:["CVSS de 7 o más","CVSS de 7 ou mais","CVSS 7 or higher"],ru3b:["Percentil EPSS de 90 o más","Percentil EPSS de 90 ou mais","EPSS percentile of 90 or higher"],ru4a:["Todo lo demás: ciclo normal de parcheo","Todo o resto: ciclo normal de correção","Everything else: normal patch cycle"],
mt_src:["Fuentes","Fontes","Sources"],
s1:["NVD (NIST)","NVD (NIST)","NVD (NIST)"],s1d:["Catálogo de CVE con CVSS, CPE y fechas. {n} peticiones en este corte.","Catálogo de CVE com CVSS, CPE e datas. {n} requisições neste corte.","CVE catalog with CVSS, CPE and dates. {n} requests in this snapshot."],
s2:["CISA KEV","CISA KEV","CISA KEV"],s2d:["Vulnerabilidades con explotación confirmada. {n} entradas, catálogo {v}.","Vulnerabilidades com exploração confirmada. {n} entradas, catálogo {v}.","Vulnerabilities with confirmed exploitation. {n} entries, catalog {v}."],
s3:["EPSS (FIRST)","EPSS (FIRST)","EPSS (FIRST)"],s3d:["Probabilidad de explotación en 30 días. Modelo {m}, puntaje del {d}.","Probabilidade de exploração em 30 dias. Modelo {m}, pontuação de {d}.","Probability of exploitation in 30 days. Model {m}, scores for {d}."],
s4:["SSVC (CISA Vulnrichment)","SSVC (CISA Vulnrichment)","SSVC (CISA Vulnrichment)"],s4d:["Explotación, automatización e impacto. Consultadas {a} CVE, {b} con datos.","Exploração, automação e impacto. Consultadas {a} CVE, {b} com dados.","Exploitation, automation and impact. {a} CVEs queried, {b} with data."],
s5:["Exploit público","Exploit público","Public exploit"],s5d:["Nuclei ({a} CVE), Metasploit ({b}) y Exploit-DB ({c}).","Nuclei ({a} CVE), Metasploit ({b}) e Exploit-DB ({c}).","Nuclei ({a} CVEs), Metasploit ({b}) and Exploit-DB ({c})."],
s6:["Ransomware por país","Ransomware por país","Ransomware by country"],s6d:["ransomware.live, solo conteos agregados por país y grupo.","ransomware.live, apenas contagens agregadas por país e grupo.","ransomware.live, aggregate counts by country and group only."],
mt_lim:["<b>Límites a tener presentes:</b> EPSS estima probabilidad, no confirma explotación. El KEV refleja lo que CISA ha verificado, así que es una cota inferior de lo explotado. La NVD tarda en asignar CVSS y producto a las CVE recientes: una CVE sin CVSS no es una CVE sin riesgo.","<b>Limites a considerar:</b> o EPSS estima probabilidade, não confirma exploração. O KEV reflete o que a CISA verificou, portanto é um limite inferior do que é explorado. A NVD demora para atribuir CVSS e produto às CVE recentes: uma CVE sem CVSS não é uma CVE sem risco.","<b>Limits to keep in mind:</b> EPSS estimates probability, it does not confirm exploitation. KEV reflects what CISA has verified, so it is a lower bound of what is exploited. NVD takes time to assign CVSS and product to recent CVEs: a CVE with no CVSS is not a CVE with no risk."],
cta_h:["Priorizar es la mitad. <b>La otra mitad es remediar.</b>","Priorizar é metade. <b>A outra metade é remediar.</b>","Prioritizing is half the job. <b>The other half is remediation.</b>"],
cta_p:["Saber qué parchear primero no reduce el riesgo hasta que se corrige. La plataforma de Vicarius cubre el ciclo completo, del descubrimiento al retorno de la inversión, con tres productos que trabajan juntos.","Saber o que corrigir primeiro não reduz o risco até que seja corrigido. A plataforma da Vicarius cobre o ciclo completo, da descoberta ao retorno do investimento, com três produtos que trabalham juntos.","Knowing what to patch first does not reduce risk until it is fixed. The Vicarius platform covers the full cycle, from discovery to return on investment, with three products that work together."],
cta_b:["Solicitar una demo","Solicitar uma demo","Request a demo"],
fl1:["Descubrir","Descobrir","Discover"],fl2:["Priorizar","Priorizar","Prioritize"],fl3:["Remediar","Remediar","Remediate"],fl4:["Medir","Medir","Measure"],
pr1_r:["Remediación","Remediação","Remediation"],pr1_d:["Detecta, prioriza y remedia vulnerabilidades en Windows, Linux y macOS, de forma manual o automatizada.","Detecta, prioriza e remedia vulnerabilidades em Windows, Linux e macOS, de forma manual ou automatizada.","Detects, prioritizes and remediates vulnerabilities on Windows, Linux and macOS, manually or automatically."],
pr1_a:["Parcheo de sistemas operativos y aplicaciones de terceros","Correção de sistemas operacionais e aplicações de terceiros","Patching for operating systems and third-party applications"],pr1_b:["Motor de scripts para vulnerabilidades de configuración","Motor de scripts para vulnerabilidades de configuração","Scripting engine for configuration-based vulnerabilities"],pr1_c:["Protección sin parche cuando aún no existe corrección","Proteção sem patch quando ainda não há correção","Patchless protection when no fix exists yet"],
pr2_r:["Visibilidad y cumplimiento","Visibilidade e conformidade","Visibility and compliance"],pr2_d:["Escanea la red, mantiene el inventario de activos y mide el cumplimiento frente a CIS y otros marcos.","Escaneia a rede, mantém o inventário de ativos e mede a conformidade com o CIS e outros marcos.","Scans the network, keeps the asset inventory and measures compliance against CIS and other frameworks."],
pr2_a:["Escaneo de redes para ver lo que está conectado","Varredura de redes para ver o que está conectado","Network scanning to see what is connected"],pr2_b:["Inventario de activos siempre actualizado","Inventário de ativos sempre atualizado","An asset inventory that stays up to date"],pr2_c:["Cumplimiento frente a CIS, PCI, HIPAA y CMMC","Conformidade com CIS, PCI, HIPAA e CMMC","Compliance against CIS, PCI, HIPAA and CMMC"],
pr3_r:["Inteligencia y retorno","Inteligência e retorno","Intelligence and return"],pr3_d:["Correlaciona las vulnerabilidades y calcula un ROI real, con costos ajustados a cada compañía.","Correlaciona as vulnerabilidades e calcula um ROI real, com custos ajustados a cada empresa.","Correlates vulnerabilities and calculates a real ROI, with costs adjusted to each company."],
pr3_a:["Vulnerabilidades, activos y parches correlacionados en una vista","Vulnerabilidades, ativos e correções correlacionados em uma visão","Vulnerabilities, assets and patches correlated in one view"],pr3_b:["ROI calculado con los costos de tu compañía","ROI calculado com os custos da sua empresa","ROI calculated with your company's own costs"],pr3_c:["Cifras para sustentar la inversión ante la dirección","Números para sustentar o investimento perante a diretoria","Figures to back the investment in front of leadership"],
pr1_e:["Ejecución manual o por políticas automáticas","Execução manual ou por políticas automáticas","Run manually or through automated policies"],pr2_e:["Brechas de configuración frente a los controles CIS","Lacunas de configuração frente aos controles CIS","Configuration gaps against CIS controls"],pr3_e:["Seguimiento del riesgo y del avance en el tiempo","Acompanhamento do risco e do avanço ao longo do tempo","Risk and progress tracked over time"],
ft_l:["Datos de fuentes públicas. Corte {d} UTC.","Dados de fontes públicas. Corte {d} UTC.","Data from public sources. Cut {d} UTC."],ft_r:['Vicarius · <a href="https://www.vicarius.io" target="_blank" rel="noopener">vicarius.io</a>','Vicarius · <a href="https://www.vicarius.io" target="_blank" rel="noopener">vicarius.io</a>','Vicarius · <a href="https://www.vicarius.io" target="_blank" rel="noopener">vicarius.io</a>'],
inc_24:["{a} en 24 h","{a} em 24 h","{a} in 24 h"],inc_30:["{a} en 30 días","{a} em 30 dias","{a} in 30 days"],inc_y:["{a} desde ayer","{a} desde ontem","{a} since yesterday"],
inc_med:["{a} días en los últimos 30 días","{a} dias nos últimos 30 dias","{a} days over the last 30 days"],inc_vs1:["{a} frente a ayer","{a} em relação a ontem","{a} vs yesterday"],inc_vs30:["{a} frente a hace 30 días","{a} em relação a 30 dias atrás","{a} vs 30 days ago"],
b_img:["↓ Descargar imagen","↓ Baixar imagem","↓ Download image"],img_src:["Fuente: {s} · Corte: {d} UTC","Fonte: {s} · Corte: {d} UTC","Source: {s} · Data cut: {d} UTC"],img_err:["No se pudo generar la imagen.","Não foi possível gerar a imagem.","The image could not be generated."],
kpi_note:["▲▼ frente al mismo período de {y}, del 1 de enero a la misma fecha. Naranja: sube el riesgo. Verde: baja.","▲▼ em relação ao mesmo período de {y}, de 1º de janeiro até a mesma data. Laranja: o risco sobe. Verde: desce.","▲▼ versus the same period of {y}, January 1 to the same date. Orange: risk goes up. Green: it goes down."],vs_prev:["Frente al mismo período de {y}","Em relação ao mesmo período de {y}","Versus the same period of {y}"],
fn_h:["Embudo de explotación","Funil de exploração","Exploitation funnel"],fn_s:["CVE publicadas en el año y cuántas llegan a cada etapa. Escala logarítmica.","CVE publicadas no ano e quantas chegam a cada etapa. Escala logarítmica.","CVEs published this year and how many reach each stage. Logarithmic scale."],
fn_one:["{n} CVE publicadas en {y} tiene explotación confirmada","{n} CVE publicadas em {y} tem exploração confirmada","{n} CVEs published in {y} has confirmed exploitation"],
fn_1:["Publicadas","Publicadas","Published"],fn_2:["Con exploit público","Com exploit público","With public exploit"],fn_3:["Explotación confirmada (KEV)","Exploração confirmada (KEV)","Confirmed exploitation (KEV)"],fn_4:["Usadas en ransomware","Usadas em ransomware","Used in ransomware"],
pl_fn:["<b>En pocas palabras:</b> de {a} CVE publicadas este año, {b} tienen explotación confirmada: el {p}. Exploit público cuenta lo que hay en Nuclei, Metasploit y Exploit-DB.","<b>Em poucas palavras:</b> de {a} CVE publicadas este ano, {b} têm exploração confirmada: {p}. Exploit público conta o que há no Nuclei, Metasploit e Exploit-DB.","<b>In short:</b> of {a} CVEs published this year, {b} have confirmed exploitation: {p}. Public exploit counts what is in Nuclei, Metasploit and Exploit-DB."],
vr_h:["Tasa de explotación por proveedor","Taxa de exploração por fornecedor","Exploitation rate by vendor"],vr_s:["De las CVE de cada proveedor publicadas desde {y}, cuántas terminaron en KEV.","Das CVE de cada fornecedor publicadas desde {y}, quantas acabaram no KEV.","Of each vendor's CVEs published since {y}, how many ended up in KEV."],
vr_n:["Proveedores con 100 CVE o más. El proveedor sale del CPE de la NVD o, si aún no lo tiene, del fabricante que publicó la CVE.","Fornecedores com 100 CVE ou mais. O fornecedor vem do CPE da NVD ou, se ainda não houver, do fabricante que publicou a CVE.","Vendors with 100 or more CVEs. The vendor comes from the NVD CPE or, when missing, from the manufacturer that published the CVE."],
one_in:["1 de cada {n}","1 em cada {n}","1 in {n}"],
cal_h:["Calendario de llegadas","Calendário de chegadas","Arrivals calendar"],cal_s:["Día más activo: {d}, con {n}.","Dia mais ativo: {d}, com {n}.","Busiest day: {d}, with {n}."],cal_all:["Todas las CVE","Todas as CVE","All CVEs"],cal_kev:["Entradas al KEV","Entradas no KEV","KEV entries"],cal_less:["Menos","Menos","Less"],cal_more:["Más","Mais","More"],
ten_h:["Diez años de vulnerabilidades","Dez anos de vulnerabilidades","Ten years of vulnerabilities"],ten_s:["CVE publicadas por año y severidad. {y}* va hasta el corte de datos.","CVE publicadas por ano e severidade. {y}* vai até o corte de dados.","CVEs published per year and severity. {y}* runs to the data cut."],
pl_ten:["<b>En pocas palabras:</b> en {y0} se publicaron {a} vulnerabilidades; en {y} ya van {b}: {x} veces más.","<b>Em poucas palavras:</b> em {y0} foram publicadas {a} vulnerabilidades; em {y} já são {b}: {x} vezes mais.","<b>In short:</b> {a} vulnerabilities were published in {y0}; {y} already has {b}: {x} times more."],
sv_c:["Crítica","Crítica","Critical"],sv_h:["Alta","Alta","High"],sv_m:["Media","Média","Medium"],sv_l:["Baja","Baixa","Low"],sv_n:["Sin puntuar","Sem pontuação","Unscored"],
m_cur:["en curso","em curso","in progress"],m_rng:["{n} meses","{n} meses","{n} months"],m_vs:["CVE: {a} ({p}) frente al mes anterior","CVE: {a} ({p}) em relação ao mês anterior","CVEs: {a} ({p}) versus the previous month"],m_vsk:["KEV: {a} frente al mes anterior","KEV: {a} em relação ao mês anterior","KEV: {a} versus the previous month"],m_var:["Variación","Variação","Change"],m_varp:["Variación %","Variação %","Change %"],cal_day:["Día","Dia","Day"],
b_csvc:["CSV","CSV","CSV"],b_link:["Enlace","Link","Link"],
copied:["Copiado","Copiado","Copied"],nocopy:["No se pudo copiar. Selecciona el texto y cópialo.","Não foi possível copiar. Selecione o texto e copie.","Could not copy. Select the text and copy it."],saved:["Archivo generado","Arquivo gerado","File generated"],b_ref:["Actualizar","Atualizar","Refresh"],ref_new:["Datos actualizados","Dados atualizados","Data updated"],ref_same:["Ya tienes los datos más recientes","Você já tem os dados mais recentes","You already have the latest data"],ref_err:["No se pudo revisar; intenta de nuevo","Não foi possível verificar; tente novamente","Could not check; try again"],
days:["días","dias","days"],entries:["entradas","entradas","entries"],
doc_t:["Priorización de vulnerabilidades: qué se explota y qué parchear primero | Vicarius","Priorização de vulnerabilidades: o que é explorado e o que corrigir primeiro | Vicarius","Vulnerability prioritization: what is exploited and what to patch first | Vicarius"],
doc_d:["Panorama diario de vulnerabilidades: CVE publicadas, explotación confirmada en CISA KEV, probabilidad de explotación (EPSS) y una lista priorizada de P1 a P4 con el motivo a la vista.","Panorama diário de vulnerabilidades: CVE publicadas, exploração confirmada no CISA KEV, probabilidade de exploração (EPSS) e uma lista priorizada de P1 a P4 com o motivo à vista.","Daily vulnerability overview: CVEs published, confirmed exploitation in CISA KEV, exploitation probability (EPSS) and a P1 to P4 prioritized list with the reason shown."],
hoy_t:["Hoy","Hoje","Today"],hoy_kev:["nuevas en KEV desde ayer","novas no KEV desde ontem","new in KEV since yesterday"],hoy_p1:["nuevas P1 en 24 h","novas P1 em 24 h","new P1s in 24 h"],hoy_up:["mayor salto de EPSS en 7 días","maior salto de EPSS em 7 dias","largest EPSS jump in 7 days"],hoy_b:["Ver mis P1 ({n})","Ver minhas P1 ({n})","See my P1s ({n})"],pts:["pts","pts","pts"],
k_critk:["CVE críticas (CVSS 9 o más) en {y}","CVE críticas (CVSS 9 ou mais) em {y}","Critical CVEs (CVSS 9 or higher) in {y}"],inc_share:["{p} de lo publicado","{p} do publicado","{p} of what was published"],
kpi_foot:["El conteo usa la fecha de publicación en la NVD y excluye las CVE rechazadas; las reservadas no figuran en la NVD. La variación de {p} frente a {y} mide cuántas CVE se publican, no cuántas se explotan: en el mismo período las entradas al KEV variaron {k}.","A contagem usa a data de publicação na NVD e exclui as CVE rejeitadas; as reservadas não constam na NVD. A variação de {p} em relação a {y} mede quantas CVE são publicadas, não quantas são exploradas: no mesmo período as entradas no KEV variaram {k}.","Counts use the NVD publication date and exclude rejected CVEs; reserved ones are not in NVD. The {p} change versus {y} measures how many CVEs get published, not how many get exploited: over the same period KEV entries changed by {k}."],
fn_note:["El embudo cuenta CVE publicadas en {y}: {a} están en KEV y {b} de ellas se usan en ransomware. Las tarjetas de arriba cuentan entradas al KEV durante {y}, sea cual sea el año de la CVE: {c} entradas y {d} con ransomware.","O funil conta CVE publicadas em {y}: {a} estão no KEV e {b} delas são usadas em ransomware. Os cartões acima contam entradas no KEV durante {y}, seja qual for o ano da CVE: {c} entradas e {d} com ransomware.","The funnel counts CVEs published in {y}: {a} are in KEV and {b} of those are used in ransomware. The cards above count KEV entries made during {y}, whatever the CVE's year: {c} entries and {d} with ransomware."],
arr_leg:["Naranja: sube el riesgo. Verde: baja.","Laranja: o risco sobe. Verde: desce.","Orange: risk goes up. Green: it goes down."],
more_more:["Ver más análisis ({n})","Ver mais análises ({n})","See more analysis ({n})"],more_less:["Ocultar análisis","Ocultar análises","Hide analysis"],
b_tbl:["Ver como tabla","Ver como tabela","View as table"],b_tblx:["Ocultar tabla","Ocultar tabela","Hide table"],cal_month:["Mes","Mês","Month"],
t_cap:["Lista priorizada de vulnerabilidades. Cada fila se puede abrir para ver el detalle.","Lista priorizada de vulnerabilidades. Cada linha pode ser aberta para ver o detalhe.","Prioritized vulnerability list. Each row can be opened for detail."],
b_plink:["Copiar enlace","Copiar link","Copy link"],list_load:["Cargando la lista…","Carregando a lista…","Loading the list…"],
det_load:["Cargando detalle…","Carregando detalhe…","Loading detail…"],det_cwe:["Debilidad","Fraqueza","Weakness"],det_ver:["Versiones afectadas","Versões afetadas","Affected versions"],det_adv:["Aviso o parche del fabricante","Aviso ou correção do fabricante","Vendor advisory or patch"],det_open:["abrir","abrir","open"],
det_kev:["En KEV desde el {a}. Fecha límite de CISA: {b}.","No KEV desde {a}. Prazo da CISA: {b}.","In KEV since {a}. CISA due date: {b}."],det_rw:["Uso conocido en campañas de ransomware.","Uso conhecido em campanhas de ransomware.","Known use in ransomware campaigns."],
det_acc:["Acción requerida por CISA (texto original): {a}","Ação exigida pela CISA (texto original): {a}","Action required by CISA: {a}"],see_page:["Ficha de la CVE","Ficha da CVE","CVE page"],det_nd:["sin dato en la fuente","sem dado na fonte","not available from the source"],
hist_h:["Fuera de la lista de 30 días","Fora da lista de 30 dias","Outside the 30-day list"],hist_load:["Buscando {c} en el KEV y en el EPSS…","Buscando {c} no KEV e no EPSS…","Looking up {c} in KEV and EPSS…"],
hist_no:["{c} no está en el KEV ni tiene EPSS de 10 % o más en este corte, así que no llega a P1 ni a P2. Su prioridad depende del CVSS.","{c} não está no KEV nem tem EPSS de 10 % ou mais neste corte, portanto não chega a P1 nem a P2. Sua prioridade depende do CVSS.","{c} is not in KEV and has no EPSS of 10% or more in this snapshot, so it does not reach P1 or P2. Its priority depends on CVSS."],
hist_pub:["publicada el {d}","publicada em {d}","published {d}"],hist_err:["No se pudo consultar el histórico; intenta de nuevo.","Não foi possível consultar o histórico; tente novamente.","The history could not be queried; try again."],
rg_tr:["▲▼ compara los últimos 3 meses completos con los 3 anteriores.","▲▼ compara os últimos 3 meses completos com os 3 anteriores.","▲▼ compares the last 3 complete months with the previous 3."],rg_s:["Sectores más afectados","Setores mais afetados","Most affected sectors"],
cs_h:["Equipos nacionales de respuesta a incidentes","Equipes nacionais de resposta a incidentes","National incident response teams"],cs_s:["Sitios oficiales de los CSIRT de la región o el país seleccionado.","Sites oficiais dos CSIRT da região ou do país selecionado.","Official CSIRT sites for the selected region or country."],cs_reg:["regional","regional","regional"],
va_h:["Validación de la priorización","Validação da priorização","Prioritization check"],va_s:["¿Las señales anticipan lo que termina explotándose?","Os sinais antecipam o que acaba sendo explorado?","Do the signals anticipate what ends up exploited?"],
va_k1:["CVE del período ya en KEV","CVE do período já no KEV","Period CVEs already in KEV"],va_k2:["P1 o P2 solo con EPSS y CVSS","P1 ou P2 só com EPSS e CVSS","P1 or P2 on EPSS and CVSS alone"],va_k3:["P3 o P4 sin las señales de CISA","P3 ou P4 sem os sinais da CISA","P3 or P4 without CISA signals"],
va_p:["<b>En pocas palabras:</b> de las {n} CVE de los últimos 30 días que ya están en el KEV, {a} tenían EPSS o CVSS suficientes para P1 o P2 sin contar las señales de CISA (KEV y SSVC). Las otras {b} solo llegan a P1 porque CISA confirmó la explotación.","<b>Em poucas palavras:</b> das {n} CVE dos últimos 30 dias que já estão no KEV, {a} tinham EPSS ou CVSS suficientes para P1 ou P2 sem contar os sinais da CISA (KEV e SSVC). As outras {b} só chegam a P1 porque a CISA confirmou a exploração.","<b>In short:</b> of the {n} CVEs from the last 30 days already in KEV, {a} had enough EPSS or CVSS for P1 or P2 without counting CISA signals (KEV and SSVC). The other {b} only reach P1 because CISA confirmed exploitation."],
va_n:["Seguimiento hacia adelante: desde el {d} se anota la primera prioridad de cada CVE sin explotación confirmada. De {p2} P2 y {p3} P3 registradas en {m}, {k2} y {k3} ya entraron al KEV.","Acompanhamento futuro: desde {d} registra-se a primeira prioridade de cada CVE sem exploração confirmada. De {p2} P2 e {p3} P3 registradas em {m}, {k2} e {k3} já entraram no KEV.","Forward tracking: since {d} the first priority of every CVE without confirmed exploitation is recorded. Of {p2} P2s and {p3} P3s recorded in {m}, {k2} and {k3} have already entered KEV."],
va_prev:[" Mes anterior ({m}): de {p2} P2 y {p3} P3, {k2} y {k3} terminaron en KEV."," Mês anterior ({m}): de {p2} P2 e {p3} P3, {k2} e {k3} acabaram no KEV."," Previous month ({m}): of {p2} P2s and {p3} P3s, {k2} and {k3} ended up in KEV."],
va_prev0:[" El resultado del mes anterior estará disponible cuando haya un mes completo de registro."," O resultado do mês anterior estará disponível quando houver um mês completo de registro."," The previous-month result will be available once a full month has been recorded."],
cl_h:["Registro de cambios de la metodología","Registro de mudanças da metodologia","Methodology change log"],
cl1:["Versión inicial: árbol de decisión P1 a P4 con KEV, SSVC, EPSS y CVSS; umbrales de EPSS de 50 % y 10 %.","Versão inicial: árvore de decisão P1 a P4 com KEV, SSVC, EPSS e CVSS; limites de EPSS de 50 % e 10 %.","Initial version: P1 to P4 decision tree with KEV, SSVC, EPSS and CVSS; EPSS thresholds of 50% and 10%."],
cl2:["La severidad de los históricos pasa a contarse con el CVSS disponible en cada CVE (NVD o fabricante), no solo el de la NVD.","A severidade dos históricos passa a ser contada com o CVSS disponível em cada CVE (NVD ou fabricante), não só o da NVD.","Historical severity is now counted with the CVSS available on each CVE (NVD or vendor), not only NVD's."],
cl3:["«Mayor EPSS» se limita a las CVE del año; se añade la validación de la priorización, la búsqueda histórica y el esquema de datos. La regla de prioridad no cambia.","«Maior EPSS» passa a limitar-se às CVE do ano; adicionam-se a validação da priorização, a busca histórica e o esquema de dados. A regra de prioridade não muda.","\"Highest EPSS\" is limited to the year's CVEs; the prioritization check, historical search and data schema are added. The priority rule does not change."],
da_eye:["Sección 7","Seção 7","Section 7"],da_h:["Datos y esquema","Dados e esquema","Data and schema"],
da_p:["Los archivos que alimentan este sitio se pueden consultar directamente. Se regeneran varias veces al día; el campo «generado» de cada archivo indica su corte en UTC.","Os arquivos que alimentam este site podem ser consultados diretamente. São regenerados várias vezes ao dia; o campo «generado» de cada arquivo indica o corte em UTC.","The files behind this site can be read directly. They are regenerated several times a day; each file's \"generado\" field gives its UTC cut."],
da_c1:["Archivo","Arquivo","File"],da_c2:["Contenido y campos","Conteúdo e campos","Content and fields"],da_c3:["Tipo","Tipo","Type"],da_obj:["objeto JSON","objeto JSON","JSON object"],
da_1:["Resumen para la primera pantalla y los gráficos. generado: fecha ISO en UTC. anio: entero. cvePorMes: mes → CVE publicadas. kev: catálogo completo, una lista por CVE con identificador, proveedor, producto, nombre, alta en KEV, publicación, ransomware (0 o 1), CVSS, EPSS, exploit público y fecha límite de CISA. epss: fecha, modelo, distribución, cambios en 7 días y mayores puntajes. hist y diez: series anuales. anual: CVE por día y severidad. ransomware: por país, víctimas, meses, grupos y sectores. hoy y validacion: cifras del día y seguimiento.","Resumo para a primeira tela e os gráficos. generado: data ISO em UTC. anio: inteiro. cvePorMes: mês → CVE publicadas. kev: catálogo completo, uma lista por CVE com identificador, fornecedor, produto, nome, inclusão no KEV, publicação, ransomware (0 ou 1), CVSS, EPSS, exploit público e prazo da CISA. epss: data, modelo, distribuição, mudanças em 7 dias e maiores pontuações. hist e diez: séries anuais. anual: CVE por dia e severidade. ransomware: por país, vítimas, meses, grupos e setores. hoy e validacion: números do dia e acompanhamento.","Summary for the first screen and the charts. generado: ISO date in UTC. anio: integer. cvePorMes: month → CVEs published. kev: full catalog, one list per CVE with identifier, vendor, product, name, KEV date, publication, ransomware (0 or 1), CVSS, EPSS, public exploit and CISA due date. epss: date, model, distribution, 7-day changes and top scores. hist and diez: yearly series. anual: CVEs per day and severity. ransomware: per country, victims, months, groups and sectors. hoy and validacion: daily figures and tracking."],
da_2:["Lista priorizada de los últimos 30 días. Cada fila es una lista: CVE, publicación (fecha y hora UTC), CVSS (número o nulo), severidad, EPSS (0 a 1), percentil EPSS, en KEV (0 o 1), ransomware (0 o 1), proveedor, producto, dos campos reservados, SSVC (explotación/automatizable/impacto), exploit público (1 Nuclei, 2 Metasploit, 4 Exploit-DB, sumados) y cambio de EPSS en 7 días.","Lista priorizada dos últimos 30 dias. Cada linha é uma lista: CVE, publicação (data e hora UTC), CVSS (número ou nulo), severidade, EPSS (0 a 1), percentil EPSS, no KEV (0 ou 1), ransomware (0 ou 1), fornecedor, produto, dois campos reservados, SSVC (exploração/automatizável/impacto), exploit público (1 Nuclei, 2 Metasploit, 4 Exploit-DB, somados) e mudança de EPSS em 7 dias.","Prioritized list for the last 30 days. Each row is a list: CVE, publication (UTC date and time), CVSS (number or null), severity, EPSS (0 to 1), EPSS percentile, in KEV (0 or 1), ransomware (0 or 1), vendor, product, two reserved fields, SSVC (exploitation/automatable/impact), public exploit (1 Nuclei, 2 Metasploit, 4 Exploit-DB, added up) and 7-day EPSS change."],
da_3:["Ficha de cada CVE, repartida en 32 archivos (00 a 31) según el número de la CVE módulo 32; se carga al abrir una fila. f: CVE del período → descripción en inglés, descripción en español, CWE, versiones afectadas y aviso del fabricante. k: CVE del KEV → acción requerida por CISA, enlace de CISA, CWE, descripción corta, versiones, aviso y descripciones.","Ficha de cada CVE, dividida em 32 arquivos (00 a 31) conforme o número da CVE módulo 32; é carregada ao abrir uma linha. f: CVE do período → descrição em inglês, descrição em espanhol, CWE, versões afetadas e aviso do fabricante. k: CVE do KEV → ação exigida pela CISA, link da CISA, CWE, descrição curta, versões, aviso e descrições.","Detail for each CVE, split into 32 files (00 to 31) by the CVE number modulo 32; loaded when a row is opened. f: period CVEs → English description, Spanish description, CWE, affected versions and vendor advisory. k: KEV CVEs → action required by CISA, CISA link, CWE, short description, versions, advisory and descriptions."],
da_4:["Todas las CVE con EPSS de 10 % o más, para la búsqueda histórica. cve: lista de [CVE, EPSS, percentil].","Todas as CVE com EPSS de 10 % ou mais, para a busca histórica. cve: lista de [CVE, EPSS, percentil].","Every CVE with EPSS of 10% or more, for historical search. cve: list of [CVE, EPSS, percentile]."],
da_5:["Registro de la primera prioridad (2 o 3) asignada a cada CVE sin explotación confirmada, por mes, para medir cuántas terminan en KEV.","Registro da primeira prioridade (2 ou 3) atribuída a cada CVE sem exploração confirmada, por mês, para medir quantas acabam no KEV.","Record of the first priority (2 or 3) given to each CVE without confirmed exploitation, by month, to measure how many end up in KEV."],
da_lic:["<b>Uso y licencia:</b> estos archivos derivan de fuentes públicas (NVD, CISA KEV, EPSS de FIRST, CISA Vulnrichment, Nuclei, Metasploit, Exploit-DB y ransomware.live) y cada una conserva sus propios términos. Mientras el sitio esté en Beta, el conjunto se publica tal cual, sin garantía y sin una licencia propia definida; cita las fuentes originales si lo reutilizas. El esquema puede cambiar: el campo «version» aumenta cuando eso ocurre.","<b>Uso e licença:</b> estes arquivos derivam de fontes públicas (NVD, CISA KEV, EPSS da FIRST, CISA Vulnrichment, Nuclei, Metasploit, Exploit-DB e ransomware.live) e cada uma mantém seus próprios termos. Enquanto o site estiver em Beta, o conjunto é publicado como está, sem garantia e sem licença própria definida; cite as fontes originais se o reutilizar. O esquema pode mudar: o campo «version» aumenta quando isso ocorre.","<b>Use and license:</b> these files derive from public sources (NVD, CISA KEV, FIRST's EPSS, CISA Vulnrichment, Nuclei, Metasploit, Exploit-DB and ransomware.live), each keeping its own terms. While the site is in Beta, the set is published as is, with no warranty and no license of its own defined; cite the original sources if you reuse it. The schema may change: the \"version\" field goes up when it does."]
};
const LANGS=["es","pt","en"],LOC={es:"es-CO",pt:"pt-BR",en:"en-US"};
let lang="es",D=null,charts=[];
const S={q:"",p:"",s:"",kev:false,x:false,chg:false,crit:"std",exp:"na",t1:.5,t2:.1,page:0,per:25,sort:{k:"prio",d:1},open:null,hm:null,prod:null,reg:"all",cc:null,cmpMode:"ytd",cmpMetric:"cve",cmpAcc:true,calYear:"cur",calLayer:"all",mRange:12,more:false};
let PEND=true,TOUCH=false,DET={f:{},k:{}},DETP={},ALTO=null,ALTOP=null,KMAP={};
const DEMO=c=>"https://www.vicarius.io/request-a-demo?utm_source=vulnerabilidades&utm_medium=referral&utm_campaign=priorizacion_beta&utm_content="+c;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=(k,p)=>{let s=(T[k]||[k,k,k])[LANGS.indexOf(lang)];if(p)for(const a in p)s=s.split("{"+a+"}").join(p[a]);return s};
const nf=(n,d=0)=>new Intl.NumberFormat(LOC[lang],{maximumFractionDigits:d,minimumFractionDigits:d}).format(n);
const pc=(x,d=1)=>new Intl.NumberFormat(LOC[lang],{style:"percent",maximumFractionDigits:d,minimumFractionDigits:d}).format(x);
const dfm=(s,o)=>new Intl.DateTimeFormat(LOC[lang],Object.assign({timeZone:"UTC"},o||{day:"2-digit",month:"short",year:"numeric"})).format(new Date(s.length<=10?s+"T00:00:00Z":s));
const locCut=()=>{const d=new Date(D.generado);if(isNaN(d)||!d.getTimezoneOffset())return "";const same=d.getDate()===d.getUTCDate(),o=same?{hour:"2-digit",minute:"2-digit",hour12:false}:{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit",hour12:false};
  try{return t("chip_loc",{h:new Intl.DateTimeFormat(LOC[lang],o).format(d)})}catch(e){return ""}};
const dtm=s=>dfm(s,{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false});
const monL=k=>new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",month:"long"}).format(new Date(k+"-15T00:00:00Z"));
const ARROW='<svg class="ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const wrapL=(a,n)=>{if(innerWidth>=560)return a+" · "+n;const o=[];let c="";a.split(" ").forEach(w=>{if(c&&(c+" "+w).length>18){o.push(c);c=w}else c=c?c+" "+w:w});if(c)o.push(c);o.push(n);return o};
const mon=k=>new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",month:"short"}).format(new Date(k+"-15T00:00:00Z"));
const monY=k=>new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",month:"short",year:"numeric"}).format(new Date(k+"-15T00:00:00Z"));
const escRe=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
// El nombre del KEV suele repetir el proveedor: "Acronis · Acronis Acronis Backup…"
const kname=k=>{let n=String(k[3]||"");if(k[1]){const re=new RegExp("^(?:"+escRe(k[1])+"\\s+)+","i");n=n.replace(re,"")}return n};
const vp=(v,p)=>!v?"–":!p?v:p.toLowerCase().startsWith(v.toLowerCase())?p:v+" · "+p;
const dd=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const med=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const qt=(a,q)=>{const s=[...a].sort((x,y)=>x-y),i=(s.length-1)*q,lo=Math.floor(i);return s[lo]+(s[Math.min(lo+1,s.length-1)]-s[lo])*(i-lo)};
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
function toast(m){const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("on"),2600)}
async function copyText(s){try{await navigator.clipboard.writeText(s);toast(t("copied"))}catch(e){toast(t("nocopy"))}}

/* ---------- Prioridad ---------- */
// fila: 0 id,1 pub,2 cvss,3 sev,4 epss,5 pct,6 kev,7 rw,8 vendor,9 product,10 en,11 es,12 ssvc,13 xflag,14 d7
// Regla base con umbrales dados. Es la misma de scripts/prioridad.py: si cambia una, cambia la otra.
function basePrio(r,t1,t2){
  const e=r[4]||0,c=r[2]||0,sv=(r[12]||"").split("/");
  if(r[6])return {p:1,k:"r_kev",sig:true};
  if(sv[0]==="A")return {p:1,k:"r_ssvca",sig:true};
  if(e>=t1)return {p:1,k:"r_e1",sig:true};
  if(e>=t2)return {p:2,k:"r_e2",sig:true};
  if(c>=9&&e>=.01)return {p:2,k:"r_c9",sig:false};
  if(sv[0]==="P"&&sv[1]==="Y")return {p:2,k:"r_ssvcp",sig:true};
  if(c>=7)return {p:3,k:"r_c7",sig:false};
  if((r[5]||0)>=.9)return {p:3,k:"r_p90",sig:false};
  return {p:4,k:"r_rest",sig:false};
}
function prio(r){
  const b=basePrio(r,S.t1,S.t2);let p=b.p,adj=0;
  if(p>1){
    let d=(S.crit==="hi"?-1:S.crit==="lo"?1:0)+(S.exp==="net"?-1:S.exp==="int"?1:0);
    d=Math.max(-1,Math.min(1,d));
    if(d>0&&b.sig)d=0;
    const np=Math.max(2,Math.min(4,p+d));adj=np-p;p=np;
  }
  return {p,k:b.k,adj};
}
// Tienen página propia (cve/CVE-….html) las CVE del KEV y las P1 con los umbrales por defecto
const hasPage=r=>!!r[6]||basePrio(r,.5,.1).p===1;
function reason(r,pr){
  let s=t(pr.k,{e:pc(r[4]||0),t:nf((pr.k==="r_e1"?S.t1:S.t2)*100),c:nf(r[2]||0,1)});
  if(pr.adj<0)s+=" "+t("r_up");if(pr.adj>0)s+=" "+t("r_dn");return s;
}
const sevOf=r=>r[3]||"NONE";
const band=e=>e==null||e<.01?0:e<.1?1:e<.5?2:3;
let ROWS=[];
function compute(){KMAP={};D.kev.forEach(k=>{KMAP[k[0]]=k});ROWS=D.filas.map(r=>{const pr=prio(r);return {r,pr}});ROWS.sort((a,b)=>a.pr.p-b.pr.p||(b.r[4]||0)-(a.r[4]||0)||(b.r[2]||0)-(a.r[2]||0)||(a.r[0]<b.r[0]?1:-1))}
function filtered(noP){
  const q=S.q.trim().toLowerCase();
  return ROWS.filter(({r,pr})=>{
    if(!noP&&S.p&&pr.p!==+S.p)return false;
    if(S.s&&sevOf(r)!==S.s)return false;
    if(S.kev&&!r[6])return false;
    if(S.x&&!r[13])return false;
    if(S.chg&&!(r[14]!=null&&Math.abs(r[14])>=.01))return false;
    if(S.hm&&(band(r[4])!==S.hm.b||sevOf(r)!==S.hm.s))return false;
    if(S.prod&&(r[8]+" "+r[9])!==S.prod)return false;
    if(q&&!(r[0].toLowerCase().includes(q)||(r[8]+" "+r[9]).toLowerCase().includes(q)))return false;
    return true;
  });
}

/* ---------- Gráficos ---------- */
function mk(id,cfg){
  const cv=$(id),c=new Chart(cv,cfg);charts.push(c);
  // Accesibilidad: cada gráfico se anuncia como imagen con su título y remite a su texto "En pocas palabras"
  const card=cv.closest(".card");
  if(card){const h=card.querySelector("h3"),sb=card.querySelector(".sub"),pl=card.querySelector(".plain");cv.setAttribute("role","img");
    cv.setAttribute("aria-label",[(h||{}).textContent,(sb||{}).textContent].filter(Boolean).join(". "));
    if(pl){if(!pl.id)pl.id="d-"+id;cv.setAttribute("aria-describedby",pl.id)}}
  return c;
}
function baseOpts(extra){
  const ink=css("--ink2"),line=css("--line");
  Chart.defaults.font.family=css("--font");Chart.defaults.scale.ticks.maxRotation=0;Chart.defaults.font.size=12;Chart.defaults.color=ink;
  const o={responsive:true,maintainAspectRatio:false,animation:false,interaction:{mode:"index",intersect:false},
    plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,usePointStyle:true,padding:14}},tooltip:{callbacks:{}}},
    scales:{x:{grid:{display:false},border:{color:line},ticks:{maxRotation:0,autoSkipPadding:10}},y:{grid:{color:line},border:{display:false},beginAtZero:true,ticks:{callback:v=>nf(v)}}}};
  return Object.assign(o,extra||{});
}
function drawCharts(){
  charts.forEach(c=>c.destroy());charts=[];closeTables();
  const A=css("--accent"),AM=css("--accent-mid"),P1=css("--p1"),P2=css("--p2"),P3=css("--p3"),P4=css("--p4b"),INK=css("--ink");
  const y=String(D.anio),months=Object.keys(D.cvePorMes).sort();
  const kevY=D.kev.filter(k=>k[4].startsWith(y));
  // 1 CVE por mes
  const dark=css("--logo-dark")==="block",F=css("--font"),last=months[months.length-1],mk12=[],sgn=n=>(n>0?"+":n<0?"−":"±")+nf(Math.abs(n));
  {let [yy,mm]=last.split("-").map(Number);for(let i=0;i<=S.mRange;i++){mk12.unshift(yy+"-"+String(mm).padStart(2,"0"));if(--mm<1){mm=12;yy--}}}
  const mval=k=>D.cvePorMes[k]!=null?D.cvePorMes[k]:((D.hist&&D.hist.cve[k.slice(0,4)])||[])[+k.slice(5)-1],kval=k=>D.kev.filter(r=>r[4].startsWith(k)).length;
  const mAll=mk12.filter((k,i)=>i===0||mval(k)!=null),mShow=mAll.slice(1),nM=mShow.length,mv=mShow.map(mval),mprev=mShow.map((k,i)=>mval(mAll[i])),kv=mShow.map(kval),kprev=mShow.map((k,i)=>kval(mAll[i]));
  const partial=last===D.generado.slice(0,7),dlt=mv.map((v,i)=>mprev[i]>0&&!(partial&&i===nM-1)?v-mprev[i]:null);
  const varPlugin={id:"mvar",afterDatasetsDraw(ch){const g=ch.ctx,m=ch.getDatasetMeta(1),ar=ch.chartArea;g.save();g.textAlign="center";
    m.data.forEach((b,i)=>{const k=mShow[i];
      if(i>0&&k.endsWith("-01")){const xx=(m.data[i-1].x+b.x)/2;g.save();g.strokeStyle=css("--ink3");g.setLineDash([4,4]);g.lineWidth=1;g.beginPath();g.moveTo(xx,ar.top);g.lineTo(xx,ar.bottom);g.stroke();g.setLineDash([]);g.textAlign="left";g.fillStyle=css("--ink3");g.font="600 11px "+F;g.fillText(k.slice(0,4),xx+5,ar.top+11);g.restore()}
      const cur=partial&&i===nM-1,d=dlt[i];if(!cur&&d==null)return;
      const l1=cur?t("m_cur"):(d>=0?"▲ ":"▼ ")+Math.abs(Math.round(d/mprev[i]*100))+" %",l2=cur?"":(d>=0?"+":"−")+nf(Math.abs(d)),w=b.width,hh=b.base-b.y,wide=w>=40;
      g.font="700 "+(wide?11:12)+"px "+F;const need=wide?(l2?34:20):g.measureText(l1).width+10,fits=hh>=need;if(!fits&&!cur)return;
      const yb=fits?b.base:b.y;g.fillStyle=!fits?css("--ink2"):cur?css("--ink"):dark?css("--surface"):"#fff";
      if(wide){if(l2){g.fillText(l1,b.x,yb-21);g.font="500 10.5px "+F;g.globalAlpha=.9;g.fillText(l2,b.x,yb-8);g.globalAlpha=1}else g.fillText(l1,b.x,yb-8)}
      else if(w>=14){g.save();g.translate(b.x+4,yb-6);g.rotate(-Math.PI/2);g.textAlign="left";g.fillText(l1,0,0);g.restore()}
    });g.restore()}};
  const mo=baseOpts({scales:{x:{grid:{display:false},border:{color:css("--line")}},y:{grid:{color:css("--line")},border:{display:false},beginAtZero:true,ticks:{callback:v=>nf(v)}},y2:{position:"right",beginAtZero:true,grid:{display:false},border:{display:false},ticks:{color:P1,precision:0}}}});
  mo.plugins.tooltip.callbacks.afterBody=it=>{const i=it[0].dataIndex,o=[];if(dlt[i]!=null){o.push(t("m_vs",{a:sgn(dlt[i]),p:(dlt[i]>=0?"+":"−")+pc(Math.abs(dlt[i])/mprev[i],0)}));o.push(t("m_vsk",{a:sgn(kv[i]-kprev[i])}))}return o};
  const cM=mk("chMonth",{data:{labels:mShow.map(mon),datasets:[
    {type:"line",label:t("s_kev"),data:kv,borderColor:P1,backgroundColor:P1,yAxisID:"y2",tension:.3,pointRadius:3,borderWidth:2,
      // el mes en curso está incompleto: su tramo va punteado y su punto, hueco
      segment:{borderDash:c=>partial&&c.p1DataIndex===nM-1?[5,4]:undefined},pointBackgroundColor:kv.map((_,i)=>partial&&i===nM-1?css("--surface"):P1),pointBorderColor:P1},
    {type:"bar",label:t("s_nvd"),data:mv,backgroundColor:mv.map((_,i)=>partial&&i===nM-1?AM:A),borderRadius:5,maxBarThickness:64,barPercentage:.95,categoryPercentage:.97}]},options:mo,plugins:[varPlugin]});
  cM.$rows=mShow;cM.$csv=[{label:t("m_var"),data:dlt},{label:t("m_varp"),data:dlt.map((d,i)=>d==null?null:Math.round(d/mprev[i]*1000)/10)}];
  $("mRange").innerHTML=[6,12].map(n=>`<button type="button" data-v="${n}" aria-pressed="${S.mRange===n}">${esc(t("m_rng",{n}))}</button>`).join("");
  {const sn=mv.reduce((a,b)=>a+b,0),sk=kv.reduce((a,b)=>a+b,0);$("pl_month").innerHTML=t("pl_month",{a:esc(monY(mShow[0])),b:esc(monY(mShow[nM-1])),n:"<b>"+nf(sn)+"</b>",k:"<b>"+nf(sk)+"</b>",pct:"<b>"+pc(sk/sn,2)+"</b>"})}
  // 2 EPSS
  mk("chEpss",{type:"bar",data:{labels:[t("b0"),t("b1"),t("b2"),t("b3")],datasets:[{label:"CVE",data:D.epss.bandas,backgroundColor:[AM,A,P3,P1],borderRadius:6,maxBarThickness:60}]},
    options:baseOpts({plugins:{legend:{display:false}},scales:{x:{grid:{display:false},border:{color:css("--line")},ticks:{autoSkip:false,maxRotation:40,minRotation:0}},y:{type:"logarithmic",grid:{color:css("--line")},border:{display:false},ticks:{callback:v=>{const l=Math.log10(v);return Math.abs(l-Math.round(l))<1e-6?nf(v):""}}}}})});
  // 3 velocidad
  const bk=d=>d<=0?0:d<=7?1:d<=30?2:d<=365?3:4,cols=[P1,P2,P3,A,P4];
  const sp=months.map(m=>{const a=[0,0,0,0,0];kevY.filter(k=>k[4].startsWith(m)&&k[5]).forEach(k=>a[bk(dd(k[5],k[4]))]++);return a});
  mk("chSpeed",{type:"bar",data:{labels:months.map(mon),datasets:[0,1,2,3,4].map(i=>({label:t("v"+i),data:sp.map(a=>a[i]),backgroundColor:cols[i],borderRadius:3,maxBarThickness:36}))},
    options:baseOpts({scales:{x:{stacked:true,grid:{display:false},border:{color:css("--line")}},y:{stacked:true,grid:{color:css("--line")},border:{display:false},ticks:{precision:0}}}})});
  // 4 proveedores
  const vm={};kevY.forEach(k=>{const v=vm[k[1]]||(vm[k[1]]=[0,0]);v[k[6]?0:1]++});
  const vs=Object.entries(vm).sort((a,b)=>(b[1][0]+b[1][1])-(a[1][0]+a[1][1])).slice(0,10);
  mk("chVend",{type:"bar",data:{labels:vs.map(v=>v[0]),datasets:[{label:t("s_rw"),data:vs.map(v=>v[1][0]),backgroundColor:P1,borderRadius:3},{label:t("s_norw"),data:vs.map(v=>v[1][1]),backgroundColor:A,borderRadius:3}]},
    options:baseOpts({indexAxis:"y",scales:{x:{stacked:true,grid:{color:css("--line")},border:{display:false},ticks:{precision:0}},y:{stacked:true,grid:{display:false},border:{color:css("--line")}}}})});
  // 5 tiempo hasta explotación
  const qk=d=>d.slice(0,4)+"-"+t("q")+(Math.floor((+d.slice(5,7)-1)/3)+1),qm={};
  D.kev.forEach(k=>{if(k[5]&&k[5]>="2021-01-01"&&k[4]>="2023-01-01"){(qm[qk(k[4])]||(qm[qk(k[4])]=[])).push(Math.max(0,dd(k[5],k[4])))}});
  const qs=Object.keys(qm).sort();
  {const fl=v=>Math.max(.5,v),rm=qs.map(q=>med(qm[q])),rq=qs.map(q=>[qt(qm[q],.25),qt(qm[q],.75)]);   // en escala logarítmica el 0 (día cero) se dibuja en la base
  mk("chTte",{data:{labels:qs,datasets:[
    {type:"line",label:t("s_med"),data:rm.map(fl),$raw:rm,borderColor:INK,backgroundColor:INK,showLine:false,pointRadius:5,pointHoverRadius:6},
    {type:"bar",label:t("s_iqr"),data:rq.map(a=>a.map(fl)),$raw:rq,backgroundColor:AM,borderRadius:4,maxBarThickness:30}]},
    options:baseOpts({plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,usePointStyle:true,padding:14}},tooltip:{callbacks:{label:c=>{const v=c.dataset.$raw[c.dataIndex];return c.dataset.type==="bar"?`${c.dataset.label}: ${nf(v[0],1)} – ${nf(v[1],1)} ${t("days")}`:`${c.dataset.label}: ${nf(v,1)}`}}}},
      scales:{x:{grid:{display:false},border:{color:css("--line")}},y:{type:"logarithmic",min:.5,afterBuildTicks:ax=>{ax.ticks.unshift({value:.5})},grid:{color:css("--line")},border:{display:false},ticks:{callback:v=>{if(v===.5)return "0";const l=Math.log10(v);return Math.abs(l-Math.round(l))<1e-6?nf(v):""}}}}})})}
  if(D.exploits&&D.exploits.anio!=null){const kp=D.kev.filter(k=>k[5].startsWith(y)),fv=[Object.values(D.cvePorMes).reduce((a,b)=>a+b,0),D.exploits.anio,kp.length,kp.filter(k=>k[6]).length];
    mk("chFunnel",{type:"bar",data:{labels:["fn_1","fn_2","fn_3","fn_4"].map((k,i)=>wrapL(t(k),nf(fv[i]))),datasets:[{label:"CVE",data:fv.map(v=>Math.max(v,1)),backgroundColor:[A,P3,P2,P1],borderRadius:6,maxBarThickness:34}]},
      options:baseOpts({indexAxis:"y",plugins:{legend:{display:false}},scales:{x:{type:"logarithmic",grid:{color:css("--line")},border:{display:false},ticks:{callback:v=>{const l=Math.log10(v);return Math.abs(l-Math.round(l))<1e-6?nf(v):""}}},y:{grid:{display:false},border:{color:css("--line")},ticks:{autoSkip:false}}}})})}
  if(D.diez){const T=D.diez,ys=T.anios.map(String),sc=[P4,P3,P2,P1,css("--p4")],ord=[3,2,1,0,4],nm=["sv_l","sv_m","sv_h","sv_c","sv_n"];
    mk("chTen",{type:"bar",data:{labels:ys.map(v=>v===y?v+"*":v),datasets:ord.map((si,j)=>({label:t(nm[j]),data:ys.map(v=>T.sev[v][si]),backgroundColor:sc[j],borderRadius:2,maxBarThickness:48}))},
      options:baseOpts({scales:{x:{stacked:true,grid:{display:false},border:{color:css("--line")}},y:{stacked:true,grid:{color:css("--line")},border:{display:false},ticks:{callback:v=>nf(v)}}}})});
    const a0=T.sev[ys[0]].reduce((x,v)=>x+v,0),b0=T.sev[y].reduce((x,v)=>x+v,0);
    $("pl_ten").innerHTML=t("pl_ten",{y0:ys[0],a:"<b>"+nf(a0)+"</b>",y,b:"<b>"+nf(b0)+"</b>",x:"<b>"+nf(b0/a0,1)+"</b>"});$("ten_s").textContent=t("ten_s",{y})}
  drawTteText(qs,qm);$("c_tte_s").textContent=t("c_tte_s",{y:qs.length?qs[0].slice(0,4):""});
  drawDay();
  renderRegion();
  renderCmp();
}
function drawTteText(qs,qm){$("pl_tte").innerHTML=t("pl_tte",{m:"<b>"+nf(med(qm[qs[qs.length-1]]),1)+"</b>"})}
function drawDay(){
  const i=charts.findIndex(c=>c.canvas.id==="chDay");if(i>=0){charts[i].destroy();charts.splice(i,1)}
  const days={};const add=(d,p,n)=>{(days[d]||(days[d]=[0,0,0,0]))[p-1]+=n};
  ROWS.forEach(({r,pr})=>add(r[1].slice(0,10),pr.p,1));
  Object.entries(D.resto.porDia).forEach(([d,n])=>add(d,4,n));
  const ks=Object.keys(days).sort(),cols=[css("--p1"),css("--p2"),css("--p3"),css("--p4b")];
  mk("chDay",{type:"bar",data:{labels:ks.map(k=>dfm(k,{day:"2-digit",month:"short"})),datasets:[0,1,2,3].map(j=>({label:"P"+(j+1),data:ks.map(k=>days[k][j]),backgroundColor:cols[j],borderRadius:2}))},
    options:baseOpts({scales:{x:{stacked:true,grid:{display:false},border:{color:css("--line")},ticks:{maxRotation:0,autoSkipPadding:14}},y:{stacked:true,grid:{color:css("--line")},border:{display:false},ticks:{callback:v=>nf(v)}}}})});
}

/* ---------- Render ---------- */
function kpi(v,k,hot,d){return `<div class="kpi${hot?" hot":""}"><div class="v num">${esc(v)}</div><div class="k">${esc(k)}</div>${d?`<div class="d">${esc(d)}</div>`:""}</div>`}
function xtags(f){return (f&1?`<span class="tag x">${t("x_n")}</span> `:"")+(f&2?`<span class="tag x">${t("x_m")}</span> `:"")+(f&4?`<span class="tag x">${t("x_e")}</span> `:"")}
function nvdLink(id){return `<a class="mono" href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(id)}" target="_blank" rel="noopener">${esc(id)}</a>`}
function renderStatic(){
  document.documentElement.lang=lang;
  const cn=document.querySelector('link[rel="canonical"]');if(cn){if(!cn.dataset.b)cn.dataset.b=cn.href;cn.href=cn.dataset.b+(lang==="es"?"":"?lang="+lang)}
  const md=document.querySelector('meta[name="description"]');if(md)md.content=t("doc_d");
  $("bMore").textContent=S.more?t("more_less"):t("more_more",{n:7});$("bMore").setAttribute("aria-expanded",S.more);
  $("ctaBtn").href=DEMO("cta");document.querySelectorAll("[data-demo]").forEach(a=>{a.href=DEMO(a.dataset.demo)});
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n,{y:D?D.anio:""}));
  document.querySelectorAll("[data-i18n-html]").forEach(e=>e.innerHTML=t(e.dataset.i18nHtml));
  document.querySelectorAll("#langs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===lang));
  const dark=css("--logo-dark")==="block";{const tb=$("theme"),tl=t(dark?"theme_l":"theme_d");tb.setAttribute("aria-label",tl);tb.title=tl}
  document.title=t("doc_t");$("fQ").placeholder=t("f_search");filtLbl();$("ft_cp").textContent=t("ft_cp",{y:new Date().getFullYear()});
  document.querySelectorAll('.dl[data-act="tbl"]').forEach(b=>{b.textContent=t(b.getAttribute("aria-expanded")==="true"?"b_tblx":"b_tbl")});
}
function renderPanorama(){
  const y=String(D.anio),kevY=D.kev.filter(k=>k[4].startsWith(y)),tot=Object.values(D.cvePorMes).reduce((a,b)=>a+b,0);
  const ds=kevY.filter(k=>k[5]).map(k=>Math.max(0,dd(k[5],k[4]))),zero=kevY.filter(k=>k[5]&&dd(k[5],k[4])<=0).length,wk=kevY.filter(k=>k[5]&&dd(k[5],k[4])>0&&dd(k[5],k[4])<=7).length;
  $("chips").innerHTML=`<span class="chip"><span class="dot"></span>${esc(t("chip_cut",{d:dtm(D.generado),l:locCut()}))}</span><button type="button" class="chip" id="bRef">↻ ${esc(t("b_ref"))}</button><span class="chip">${esc(t("chip_epss",{d:dfm(D.epss.fecha)}))}</span><span class="chip">${esc(t("chip_kev",{v:D.kevCatalogo.version}))}</span>${(()=>{const h=Math.floor((Date.now()-Date.parse(D.generado))/36e5);return h>=8?`<span class="chip warn"><span class="dot"></span>${esc(t("chip_old",{h:nf(h)}))}</span>`:`<span class="chip"><span class="dot"></span>${esc(t("chip_auto"))}</span>`})()}`;
  const cut=D.generado.slice(0,10),back=n=>new Date(Date.parse(cut+"T00:00:00Z")-n*864e5).toISOString().slice(0,10),d1=back(1),d30=back(30),I=D.inc||{};
  const crit=((D.hist&&D.hist.crit[y])||[]).reduce((a,b)=>a+b,0);
  const sg=n=>(n>0?"+":n<0?"−":"±")+nf(Math.abs(n)),k1=D.kev.filter(k=>k[4]>=d1),k30=D.kev.filter(k=>k[4]>=d30),J=a=>a.filter(Boolean).join(" · ");
  const z30=k30.filter(k=>k[5]&&dd(k[5],k[4])<=0).length,m30=med(k30.filter(k=>k[5]).map(k=>Math.max(0,dd(k[5],k[4]))));
  $("kpis").innerHTML=kpi(nf(tot),t("k_nvd",{y}),0,I.cve30!=null?J([t("inc_24",{a:sg(I.cve24)}),t("inc_30",{a:sg(I.cve30)})]):"")
    +kpi(nf(crit),t("k_critk",{y}),0,tot?t("inc_share",{p:pc(crit/tot,1)}):"")
    +kpi(nf(kevY.length),t("k_kev",{y}),1,J([t("inc_y",{a:sg(k1.length)}),t("inc_30",{a:sg(k30.length)})]))
    +kpi(nf(kevY.filter(k=>k[6]).length),t("k_rw"),0,t("inc_30",{a:sg(k30.filter(k=>k[6]).length)}))
    +kpi(nf(D.kev.filter(k=>k[5].startsWith(y)).length),t("k_kevy",{y}),0,J([t("inc_y",{a:sg(k1.filter(k=>k[5].startsWith(y)).length)}),t("inc_30",{a:sg(k30.filter(k=>k[5].startsWith(y)).length)})]))
    +kpi(nf(med(ds),1),t("k_med"),0,m30!=null?t("inc_med",{a:nf(m30,1)}):"")
    +kpi(nf(zero),t("k_zero"),1,t("inc_30",{a:sg(z30)}))
    +kpi(nf(D.epss.ge10),t("k_e10"),0,J([I.e10_1!=null?t("inc_vs1",{a:sg(D.epss.ge10-I.e10_1)}):"",I.e10_30!=null?t("inc_vs30",{a:sg(D.epss.ge10-I.e10_30)}):""]));
  const py=String(D.anio-1),pk=D.kev.filter(k=>k[4]>=py+"-01-01"&&k[4]<=py+cut.slice(4)),chip=(a,b)=>b>0?`<span class="chp ${a>=b?"up":"down"}" title="${esc(t("vs_prev",{y:py}))}">${a>=b?"▲":"▼"} ${pc(Math.abs(a-b)/b,0)}</span>`:"";
  const CH=[I.cvePrevYtd?chip(tot,I.cvePrevYtd):"","",chip(kevY.length,pk.length),chip(kevY.filter(k=>k[6]).length,pk.filter(k=>k[6]).length),"","",chip(zero,pk.filter(k=>k[5]&&dd(k[5],k[4])<=0).length),""];
  [...$("kpis").children].forEach((el,i)=>{if(CH[i])el.querySelector(".v").insertAdjacentHTML("beforeend",CH[i])});
  $("kpi_note").textContent=t("kpi_note",{y:py});
  const sp2=(a,b)=>(a>=b?"+":"−")+pc(Math.abs(a-b)/b,0);
  $("kpi_foot").textContent=I.cvePrevYtd&&pk.length?t("kpi_foot",{p:sp2(tot,I.cvePrevYtd),y:py,k:sp2(kevY.length,pk.length)}):"";
  const kpub=D.kev.filter(k=>k[5].startsWith(y));
  $("fn_note").textContent=t("fn_note",{y,a:nf(kpub.length),b:nf(kpub.filter(k=>k[6]).length),c:nf(kevY.length),d:nf(kevY.filter(k=>k[6]).length)});
  renderHoy();
  $("c_epss_s").textContent=t("c_epss_s",{d:dfm(D.epss.fecha),n:nf(D.epss.total)});
  $("pl_epss").innerHTML=t("pl_epss",{pct:"<b>"+pc(D.epss.bandas[0]/D.epss.total)+"</b>",n:"<b>"+nf(D.epss.ge10)+"</b>"});
  $("pl_speed").innerHTML=t("pl_speed",{y,a:"<b>"+nf(zero)+"</b>",b:"<b>"+nf(wk)+"</b>"});
  $("lsChg").innerHTML=D.epss.cambios.slice(0,10).map(c=>{const d=c[1]-c[2];return `<div class="row"><span class="${d>0?"up":"down"}">${d>0?"▲":"▼"}</span><span class="t">${nvdLink(c[0])} ${c[3]?'<span class="tag kev">KEV</span>':""}<small class="num">${pc(c[2])} → ${pc(c[1])}</small></span><span class="num ${d>0?"up":"down"}">${d>0?"+":"−"}${nf(Math.abs(d)*100,1)}</span></div>`}).join("");
const ty=(D.epss.topAnios||[y]).join(" · "),hi=v=>v>=.9995?"> "+pc(.999,1):pc(v,2);
  $("c_top_h").textContent=t("c_top_h",{y:ty});$("c_top_s").textContent=t("c_top_s",{y:ty});
  $("lsTop").innerHTML=D.epss.top.slice(0,10).map((c,i)=>`<div class="row"><span class="num" style="color:var(--ink2)">${i+1}</span><span class="t">${nvdLink(c[0])} ${c[3]?'<span class="tag kev">KEV</span> ':""}${xtags(c[4])}</span><span class="num"><b>${hi(c[1])}</b></span></div>`).join("");
  $("lsLast").innerHTML=D.kev.slice(-10).reverse().map(k=>`<div class="row"><span class="pill p1">P1</span><span class="t">${nvdLink(k[0])} ${k[6]?`<span class="tag rw">${t("rw")}</span>`:""}<small>${esc(k[1])} · ${esc(kname(k))}</small></span><span class="num" style="color:var(--ink2);font-size:12.5px">${esc(dfm(k[4],{day:"2-digit",month:"short"}))}</span></div>`).join("");
}
function renderHoy(){
  const cut=D.generado.slice(0,10),d1=new Date(Date.parse(cut+"T00:00:00Z")-864e5).toISOString().slice(0,10),h24=new Date(Date.parse(D.generado)-864e5).toISOString().slice(0,16),H=D.hoy||{};
  const p1n=PEND?H.p1_24:ROWS.filter(x=>x.pr.p===1&&x.r[1]>=h24).length,p1t=PEND?H.p1:ROWS.filter(x=>x.pr.p===1).length;
  const up=D.epss.cambios.map(c=>[c[0],c[1]-c[2]]).sort((a,b)=>b[1]-a[1])[0];
  const ym=D.generado.slice(0,7),el=(Date.parse(D.generado)-Date.parse(ym+"-01T00:00:00Z"))/864e5,mk=Object.keys(D.cvePorMes).sort(),pm=mk[mk.indexOf(ym)-1];
  // ritmo del mes en curso; en las primeras 24 h del mes se usa el mes anterior completo
  const prev=el<1&&pm,rm=prev?pm:ym,rate=prev?D.cvePorMes[pm]/new Date(Date.UTC(+pm.slice(0,4),+pm.slice(5,7),0)).getUTCDate():(D.cvePorMes[ym]||0)/Math.max(el,1/24);
  const st=(q,u,l)=>`<div class="n"><div class="q"><b>${q}</b>${u?`<i>${u}</i>`:""}</div><span>${l}</span></div>`;
  $("hoy").setAttribute("aria-label",t("hoy_t"));
  $("hoy").innerHTML=st(nf(Math.round(rate)),esc(t("u_day")),esc(t("hoy_rate",{m:monL(rm)})))+st(nf(D.kev.filter(k=>k[4]>=d1).length),"",esc(t("hoy_kev")))+st(p1n==null?"–":nf(p1n),"",esc(t("hoy_p1")))+st(up&&up[1]>0?"+"+nf(up[1]*100,1):"–",up&&up[1]>0?esc(t("pts")):"",esc(t("hoy_up"))+(up&&up[1]>0?" · "+nvdLink(up[0]):""));
  $("heroCta").innerHTML=`<button type="button" class="btn lg" id="bP1">${esc(t("hoy_b",{n:p1t==null?"…":nf(p1t)}))}${ARROW}</button><a class="btn ghost lg" href="${DEMO("hero")}" target="_blank" rel="noopener">${esc(t("cta_b"))}</a>`;
  renderHviz(p1t,p1n);
}
// Vista previa del encabezado: tarjetas al estilo del producto, con los datos del corte
function renderHviz(p1t,p1n){
  const box=$("hviz"),A=D.anual;if(!A||!A.dia){box.hidden=true;return}
  const cut=D.generado.slice(0,10),ym=cut.slice(0,7),days=Object.keys(A.dia).sort(),sv=[0,0,0,0,0];
  days.forEach(d=>{if(d.startsWith(ym))A.dia[d].forEach((v,i)=>{sv[i]+=v})});
  const tot=sv.reduce((x,y)=>x+y,0),mx=Math.max(1,...sv);
  const rows=[["c","sv_c"],["h","sv_h"],["m","sv_m"],["l","sv_l"],["n","sv_n"]].map(([c,k],i)=>`<div class="hvb ${c}"><span class="lb">${esc(t(k))}</span><span class="tr"><i style="width:${Math.max(1,sv[i]/mx*86).toFixed(1)}%"></i><b>${nf(sv[i])}</b></span></div>`).join("");
  // última entrada al KEV: la más reciente y, entre las del mismo día, la de mayor EPSS
  const k=[...D.kev].sort((x,y)=>y[4].localeCompare(x[4])||(y[8]||0)-(x[8]||0))[0],ky=D.kev.filter(x=>x[4].startsWith(String(D.anio))).length;
  box.hidden=false;
  $("hvBadge").innerHTML=`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l7 2.6v5.4c0 4.4-2.9 7.4-7 9-4.1-1.6-7-4.6-7-9V4.1z" fill="currentColor"/><path d="M10 6v4.4M10 13.3v.2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>KEV ${esc(String(D.anio))}<span>${nf(ky)}</span>`;
  box.innerHTML=`${k?`<div class="hv kev"><h3><span>${esc(t("hv_last"))}</span></h3><div class="tags"><span class="tag kev">KEV</span>${k[6]?`<span class="tag rw">${esc(t("rw"))}</span>`:""}<span class="mono">${esc(k[0])}</span></div><div class="vp"><b>${esc(k[1])}</b><small>${esc(k[2])} · ${esc(t("added",{d:dfm(k[4])}))}</small></div><div class="nm">${esc(kname(k))}</div><div class="meter"><i style="width:${Math.round((k[8]||0)*100)}%"></i></div><div class="mt"><span>CVSS <b>${k[7]!=null?nf(k[7],1):"–"}</b></span><span>EPSS <b>${k[8]!=null?nf(k[8]*100,1)+" %":"–"}</b></span></div><button type="button" class="hvbtn" data-cve="${esc(k[0])}">${esc(t("hv_see"))}${ARROW}</button></div>`:"<div></div>"}
<div class="hv sevc"><h3><span>${esc(t("hv_pub",{m:monL(ym)}))}</span><b>${nf(tot)}</b></h3>${rows}</div>
<div class="hv ring"><div class="circ"><b>${p1t==null?"…":nf(p1t)}</b><small>P1</small></div><div class="up">${p1n==null?"":esc(t("inc_24",{a:"+"+nf(p1n)}))}</div><span>${esc(t("hv_p1"))}</span></div>`;
}
function renderList(){
  if(PEND){$("ls_p").textContent=t("list_load");$("tbody").innerHTML=`<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--ink2)">${esc(t("list_load"))}</td></tr>`;return}
  const P=D.periodo,rest=Object.values(D.resto.porDia).reduce((a,b)=>a+b,0),cnt=[0,0,0,0];ROWS.forEach(x=>cnt[x.pr.p-1]++);
  $("ls_p").textContent=t("ls_p",{a:dfm(P.desde),b:dfm(P.hasta),n:nf(P.total)});
  $("kpis2").innerHTML=kpi(nf(P.total),t("k_per"))+kpi(nf(cnt[0]),t("k_p1"),1)+kpi(nf(cnt[1]),t("k_p2"))+kpi(nf(D.filas.filter(r=>r[6]).length),t("k_inkev"))+kpi(nf(D.filas.filter(r=>(r[2]||0)>=9).length),t("k_crit"))+kpi(nf(D.filas.filter(r=>r[13]).length),t("k_x"));
  $("lb_t1").textContent=t("lb_t1",{v:nf(S.t1*100)});$("lb_t2").textContent=t("lb_t2",{v:nf(S.t2*100)});
  // mapa de calor
  const sevs=["CRITICAL","HIGH","MEDIUM","LOW","NONE"],m=[0,1,2,3].map(()=>[0,0,0,0,0]);
  D.filas.forEach(r=>m[band(r[4])][sevs.indexOf(sevOf(r))]++);
  Object.entries(D.resto.porSev).forEach(([s,n])=>{const i=sevs.indexOf(s);m[0][i<0?4:i]+=n});
  const mx=Math.max(...m.flat());const SH={CRITICAL:"CRIT",HIGH:"HIGH",MEDIUM:"MED",LOW:"LOW"},mxA=css("--logo-dark")==="block"?46:70;
  let h=`<span class="h"></span>`+sevs.map(s=>`<span class="h c">${s==="NONE"?esc(t("nocvss")):`<span class="lgx">${s}</span><span class="smx">${SH[s]}</span>`}</span>`).join("");
  [3,2,1,0].forEach(b=>{h+=`<span class="h">${esc(t("b"+b))}</span>`+sevs.map((s,i)=>{const v=m[b][i],a=v?Math.round(8+mxA*Math.log(v+1)/Math.log(mx+1)):0,on=S.hm&&S.hm.b===b&&S.hm.s===s;return `<button type="button" data-b="${b}" data-s="${s}" aria-pressed="${!!on}" aria-label="EPSS ${esc(t("b"+b))} · ${s==="NONE"?esc(t("nocvss")):s}: ${nf(v)}" style="background:color-mix(in srgb,var(--accent) ${a}%,var(--surface))">${nf(v)}</button>`}).join("")});
  $("heat").innerHTML=h;
  // productos
  const pm={};let withP=0;D.filas.forEach(r=>{if(r[8]){withP++;const k=r[8]+" "+r[9];pm[k]=(pm[k]||0)+1}});
  const ps=Object.entries(pm).sort((a,b)=>b[1]-a[1]).slice(0,10),pmx=ps.length?ps[0][1]:1;
  $("c_prod_s").textContent=t("c_prod_s",{pct:pc(withP/Math.max(1,D.filas.length),0)});
  $("prods").innerHTML=ps.map(([k,n])=>`<button type="button" data-prod="${esc(k)}" title="${esc(k)}"${S.prod===k?' style="font-weight:600"':""}><span class="nm">${esc(k)}</span><span class="bar"><i style="width:${Math.round(n/pmx*100)}%"></i></span><span class="num">${nf(n)}</span></button>`).join("");
  $("ls_note").textContent=t("ls_note",{a:nf(D.filas.length),b:nf(rest)});
  renderTable();
}
// Orden por columna: sentido del primer clic. Los vacíos van siempre al final.
const SORTS={prio:1,pub:-1,cvss:-1,epss:-1,due:1};
const dueOf=r=>{const k=KMAP[r[0]];return (k&&k[10])||""};
function listed(){
  const f=filtered(),k=S.sort.k,d=S.sort.d;
  if(k==="prio")return d>0?f:f.slice().reverse();
  const g={pub:x=>x.r[1],cvss:x=>x.r[2],epss:x=>x.r[4],due:x=>dueOf(x.r)}[k];
  return f.map((x,i)=>[x,i]).sort((a,b)=>{const va=g(a[0]),vb=g(b[0]),ea=va==null||va==="",eb=vb==null||vb==="";if(ea||eb)return ea===eb?a[1]-b[1]:ea?1:-1;return va<vb?-d:va>vb?d:a[1]-b[1]}).map(x=>x[0]);
}
function syncCtl(){$("fQ").value=S.q;$("fP").value=S.p;$("fS").value=S.s;$("fK").checked=S.kev;$("fX").checked=S.x;$("fC").checked=S.chg;$("fN").value=String(S.per)}
function filtLbl(){const na=(S.s?1:0)+(S.kev?1:0)+(S.x?1:0)+(S.chg?1:0);$("bFilt").textContent=t("b_filt")+(na?" ("+na+")":"")}
const cweLinks=a=>(a||[]).filter(x=>/^CWE-\d+$/.test(x)).map(x=>`<a href="https://cwe.mitre.org/data/definitions/${x.slice(4)}.html" target="_blank" rel="noopener">${x}</a>`).join(", ");
const safeUrl=u=>/^https?:\/\//i.test(u||"")?u:"";
// Ficha de una CVE (r: fila). Si su parte de detalle/ aún no llegó, devuelve null y la pide.
function detailHtml(r,pr,noLinks){
  const id=r[0],pt=partOf(id);
  if(!DETP[pt]||!DETP[pt].done){ensureDet(id).then(()=>{renderTable()}).catch(()=>{});return `<div>${esc(t("det_load"))}</div>`}
  const f=DET.f[id]||[],k=DET.k[id]||[],kr=KMAP[id],sv=(r[12]||"").split("/"),d=r[14];
  const es=f[1]||k[7],en=f[0]||k[6]||k[3],desc=lang==="es"&&es?es:en,orig=desc&&!(lang==="es"&&es)&&lang!=="en";
  const cwe=cweLinks((f[2]&&f[2].length?f[2]:k[2])||[]),ver=f[3]||k[4],adv=safeUrl(k[1])||safeUrl(f[4])||safeUrl(k[5]);
  const due=(kr&&kr[10])||"",over=due&&due<D.generado.slice(0,10),A=[],F=[],fact=(l,v)=>F.push(`<div><dt>${esc(l)}</dt><dd>${v}</dd></div>`);
  // izquierda: por qué tiene esa prioridad y qué es; derecha: los datos para decidir
  A.push(`<div class="why">${noLinks?"":`<span class="pill p${pr.p}">P${pr.p}</span>`}<span>${esc(reason(r,pr))}</span></div>`);
  A.push(`<p>${esc(desc||t("nodesc"))}${orig?` <em>${esc(t("orig"))}</em>`:""}</p>`);
  if(k[0])A.push(`<p class="sm">${esc(t("det_acc",{a:k[0]}))}</p>`);
  if(r[12])A.push(`<p class="sm">${esc(t("ssvc_l",{e:t("se_"+sv[0]),a:sv[1]?t("sa_"+sv[1]):"–",t:sv[2]?t("st_"+sv[2]):"–"}))}</p>`);
  if(d!=null&&Math.abs(d)>=.001)A.push(`<p class="sm">${esc(t("d7",{d:(d>0?"+":"−")+nf(Math.abs(d)*100,1)}))}</p>`);
  if(kr){fact(t("dl_kev"),esc(dfm(kr[4])));fact(t("th_due"),due?esc(dfm(due))+(over?` <span class="tag over">${esc(t("due_over"))}</span>`:""):"–");fact(t("rw"),esc(t(kr[6]?"dl_rw_y":"s_norw")))}
  fact(t("det_cwe"),cwe||esc(t("det_nd")));fact(t("det_ver"),esc(ver||t("det_nd")));
  fact(t("det_adv"),adv?`<a href="${esc(adv)}" target="_blank" rel="noopener nofollow">${esc(t("det_open"))}</a>`:esc(t("det_nd")));
  let h=`<div class="dt"><div class="dt-a">${A.join("")}</div><dl class="dt-f">${F.join("")}</dl></div>`;
  if(!noLinks)h+=`<div class="dt-x"><div class="dt-v"><a class="btn" href="${DEMO("tabla")}" target="_blank" rel="noopener">${esc(t("see_vrx"))}${ARROW}</a><span>${esc(t("vrx_line"))}</span></div><div class="lnk">${hasPage(r)?`<a href="cve/${encodeURIComponent(id)}.html?lang=${lang}">${esc(t("see_page"))}</a>`:""}<a href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(id)}" target="_blank" rel="noopener">${esc(t("see_nvd"))}</a><button type="button" class="lk" data-cp="${esc(id)}">${esc(t("b_cpcve"))}</button></div></div>`;
  return h;
}
function renderTable(){
  if(PEND)return;
  const f=listed(),pages=Math.max(1,Math.ceil(f.length/S.per));if(S.page>=pages)S.page=pages-1;
  const cut=D.generado.slice(0,10),cnt=[0,0,0,0];let all=0;filtered(true).forEach(x=>{cnt[x.pr.p-1]++;all++});
  // pestañas de prioridad: el conteo es el que dejan los demás filtros
  $("pTabs").setAttribute("aria-label",t("p_tabs"));
  $("pTabs").innerHTML=`<button type="button" data-p="" aria-pressed="${!S.p}">${esc(t("o_allp"))} <small>${nf(all)}</small></button>`+[1,2,3,4].map(p=>`<button type="button" data-p="${p}" aria-pressed="${S.p===String(p)}"><i class="pd p${p}"></i>P${p} <small>${nf(cnt[p-1])}</small></button>`).join("");
  // filtros activos, cada uno se quita con su ×
  const ch=[],add=(k,l)=>ch.push(`<button type="button" class="fchip" data-clear="${k}" aria-label="${esc(t("f_rm",{f:l}))}"><span>${esc(l)}</span><i aria-hidden="true">×</i></button>`);
  if(S.q.trim())add("q","“"+S.q.trim()+"”");if(S.p)add("p","P"+S.p);if(S.s)add("s",S.s==="NONE"?t("nocvss"):S.s);if(S.kev)add("kev",t("f_kev"));if(S.x)add("x",t("f_x"));if(S.chg)add("chg",t("f_chg"));
  if(S.hm)add("hm","EPSS "+t("b"+S.hm.b)+" · "+(S.hm.s==="NONE"?t("nocvss"):S.hm.s));if(S.prod)add("prod",S.prod);
  $("nRes").textContent=f.length===1?t("n_res1"):t("n_res",{n:nf(f.length)});$("fChips").innerHTML=ch.join("");$("bReset").hidden=!ch.length;filtLbl();
  const H=[["th_ps","prio","tp","th_p"],["th_cvep","","",""],["th_date","pub","tpub","th_pub"],["th_cvss","cvss","right tcv",""],["th_epss","epss","right tep",""],["th_sig","","tsig",""],["th_due","due","tdue",""]];
  $("thead").innerHTML=H.map(([k,so,c,full])=>{const on=so&&S.sort.k===so;return `<th scope="col"${c?` class="${c}"`:""}${so?` aria-sort="${on?(S.sort.d>0?"ascending":"descending"):"none"}"`:""}${k==="th_due"?` title="${esc(t("due_tip"))}"`:full?` title="${esc(t(full))}"`:""}>${so?`<button type="button" class="ths" data-sort="${so}"${full?` aria-label="${esc(t(full))}"`:""}>${esc(t(k))}<span class="car" aria-hidden="true">${on?(S.sort.d>0?"▲":"▼"):"↕"}</span></button>`:esc(t(k))}</th>`}).join("");
  const sl=f.slice(S.page*S.per,S.page*S.per+S.per);let h="";
  sl.forEach(({r,pr})=>{
    const d=r[14],arrow=d!=null&&Math.abs(d)>=.01?`<span class="${d>0?"up":"down"}">${d>0?"▲":"▼"}</span> `:"",op=S.open===r[0],due=dueOf(r),over=due&&due<cut;
    h+=`<tr class="r" data-id="${esc(r[0])}" tabindex="0" aria-expanded="${op}"><td><span class="pill p${pr.p}">P${pr.p}</span></td><td class="cc"><span class="cid mono">${esc(r[0])}</span>${r[8]?`<span class="cpr">${esc(vp(r[8],r[9]))}</span>`:""}<span class="cwhy">${esc(reason(r,pr))}</span></td><td class="num cpub">${esc(dfm(r[1].slice(0,10),{day:"2-digit",month:"short"}))}</td><td class="right num" data-l="CVSS">${r[2]!=null?nf(r[2],1)+` <span class="sev ${esc(r[3])}">${esc(r[3])}</span>`:"–"}</td><td class="right num cep" data-l="EPSS"><span class="epv">${arrow}${r[4]!=null?pc(r[4],r[4]<.1?2:1):"–"}</span>${r[4]!=null?`<span class="epb"><i style="width:${Math.max(3,Math.round(r[4]*100))}%"></i></span>`:""}</td><td class="csig">${r[6]?'<span class="tag kev">KEV</span> ':""}${r[7]?`<span class="tag rw">${t("rw")}</span> `:""}${xtags(r[13])}</td><td class="cdue${due?"":" nodue"}" data-l="${esc(t("th_due"))}">${due?`<span class="num">${esc(dfm(due,{day:"2-digit",month:"short"}))}</span>${over?` <span class="tag over">${esc(t("due_over"))}</span>`:""}`:"–"}</td></tr>`;
    if(op)h+=`<tr class="det"><td colspan="7">${detailHtml(r,pr)}</td></tr>`;
  });
  $("tbody").innerHTML=h||`<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--ink2)">${esc(t("none"))}</td></tr>`;
  $("pgInfo").textContent=f.length?t("pg",{a:nf(S.page*S.per+1),b:nf(Math.min(f.length,S.page*S.per+S.per)),n:nf(f.length)}):"";
  $("pgPrev").disabled=S.page<=0;$("pgNext").disabled=S.page>=pages-1;
  renderHist(f.length);
  if(TOUCH)writeHash();
}
/* ---------- Búsqueda histórica: cualquier CVE del KEV o con EPSS de 10 % o más ---------- */
let HISTQ="";
function renderHist(found){
  const box=$("histBox"),q=S.q.trim().toUpperCase();
  if(found||!/^CVE-\d{4}-\d{4,}$/.test(q)){box.hidden=true;HISTQ="";return}
  box.hidden=false;HISTQ=q;
  const kr=KMAP[q],head=`<b>${esc(t("hist_h"))}</b>`,nvd=`<a href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(q)}" target="_blank" rel="noopener">${esc(t("see_nvd"))}</a>`;
  const show=(r,extra)=>{const pr=prio(r);box.innerHTML=`${head}<div><span class="pill p${pr.p}">P${pr.p}</span> <span class="mono">${esc(q)}</span> ${r[6]?'<span class="tag kev">KEV</span> ':""}${r[7]?`<span class="tag rw">${t("rw")}</span> `:""}${xtags(r[13])}${r[1]?" · "+esc(t("hist_pub",{d:dfm(r[1])})):""}${r[8]?" · "+esc(vp(r[8],r[9])):""}</div><div>CVSS ${r[2]!=null?nf(r[2],1):"–"} · EPSS ${r[4]!=null?pc(r[4],r[4]<.1?2:1):"–"}</div>${extra||`<div class="why">${esc(reason(r,pr))}</div>`}<div class="lnk">${r[6]?`<a href="cve/${encodeURIComponent(q)}.html?lang=${lang}">${esc(t("see_page"))}</a>`:""}${nvd}<a href="${DEMO("busqueda")}" target="_blank" rel="noopener">${esc(t("see_vrx"))}</a></div>`};
  if(kr){const r=[q,kr[5],kr[7],"",kr[8],null,1,kr[6],kr[1],kr[2],"","","",kr[9],null],pt=partOf(q);
    if(DETP[pt]&&DETP[pt].done){const pr=prio(r);show(r,detailHtml(r,pr,true))}
    else{show(r);ensureDet(q).then(()=>{if(HISTQ===q)renderHist(0)}).catch(()=>{})}
    return}
  if(!ALTO){box.innerHTML=`${head}<div>${esc(t("hist_load",{c:q}))}</div>`;ensureAlto().then(()=>{if(HISTQ===q)renderHist(0)}).catch(()=>{if(HISTQ===q)box.innerHTML=`${head}<div>${esc(t("hist_err"))}</div>`});return}
  const a=ALTO.get(q);
  if(a)show([q,"",null,"",a[0],a[1],0,0,"","","","","",0,null]);
  else box.innerHTML=`${head}<div>${esc(t("hist_no",{c:q}))}</div><div>${nvd}</div>`;
}
function renderSummaries(){
  const cut=D.generado.slice(0,10),day=n=>new Date(Date.parse(cut+"T00:00:00Z")-n*864e5).toISOString().slice(0,10);
  const build=(from,to,topN)=>{
    const inR=d=>d>=from&&d<=to,rs=ROWS.filter(x=>inR(x.r[1].slice(0,10)));
    let rest=0;Object.entries(D.resto.porDia).forEach(([d,n])=>{if(inR(d))rest+=n});
    const p1=rs.filter(x=>x.pr.p===1).length,p2=rs.filter(x=>x.pr.p===2).length,top=rs.filter(x=>x.pr.p<=2).slice(0,topN);
    const L=[t("sum_t",{a:from===to?dfm(from):t("sum_r",{a:dfm(from),b:dfm(to)})}),"",t("sum_1",{n:nf(rs.length+rest)}),t("sum_2",{n:nf(rs.filter(x=>(x.r[2]||0)>=9).length)}),t("sum_3",{n:nf(D.kev.filter(k=>inR(k[4])).length)}),t("sum_4",{a:nf(p1),b:nf(p2)}),""];
    if(top.length){L.push(t("sum_5"));top.forEach(x=>L.push(`• P${x.pr.p} ${x.r[0]}${x.r[8]?" ("+vp(x.r[8],x.r[9]).replace(" · "," ")+")":""} · CVSS ${x.r[2]!=null?nf(x.r[2],1):"–"} · EPSS ${x.r[4]!=null?pc(x.r[4]):"–"}${x.r[6]?" · KEV":""}`))}else L.push(t("sum_none"));
    L.push("",t("sum_6",{d:dtm(D.generado)}));return L.join("\n");
  };
  $("sumD").textContent=build(day(1),day(1),5);$("sumW").textContent=build(day(7),day(1),10);
}
/* ---------- Embudo, tasa por proveedor y calendario ---------- */
function renderExtras(){
  const y=String(D.anio),tot=Object.values(D.cvePorMes).reduce((a,b)=>a+b,0),kp=D.kev.filter(k=>k[5].startsWith(y));
  $("fn_one").innerHTML=kp.length?t("fn_one",{n:"<b>"+esc(t("one_in",{n:nf(Math.round(tot/kp.length))}))+"</b>",y}):"";
  $("pl_fn").innerHTML=t("pl_fn",{a:"<b>"+nf(tot)+"</b>",b:"<b>"+nf(kp.length)+"</b>",p:"<b>"+pc(kp.length/tot,2)+"</b>"});
  const R=D.vendTasa||[],mx=Math.max(...R.map(r=>r[2]/r[1]),1e-9);
  $("vr_s").textContent=t("vr_s",{y:D.anio-1});
  $("vrate").innerHTML=R.slice(0,10).map(r=>`<div class="vr"><span class="nm" title="${esc(r[0])}">${esc(r[0])}</span><span class="bar"><i style="width:${Math.max(3,Math.round(r[2]/r[1]/mx*100))}%"></i></span><span class="num"><b>${esc(t("one_in",{n:nf(Math.round(r[1]/r[2]))}))}</b> <small>${nf(r[2])} / ${nf(r[1])}</small></span></div>`).join("")||'<div class="sub">–</div>';
  renderCal();
}
let CAL=null;
const rgb=s=>{s=String(s).trim();if(s[0]==="#"){if(s.length===4)s="#"+[...s.slice(1)].map(c=>c+c).join("");return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16))}return (s.match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(Number)};
function calSnap(){
  const C=28,G=7,ST=C+G,T=48,cols=Math.ceil((CAL.off+CAL.cells.length)/7),c=document.createElement("canvas");c.width=cols*ST-G;c.height=T+7*ST+62;
  const x=c.getContext("2d"),F=css("--font"),ac=rgb(css("--accent")),sf=rgb(css("--surface")),mix=p=>`rgb(${ac.map((v,i)=>Math.round(v*p+sf[i]*(1-p))).join(",")})`,col=[css("--bg2"),mix(.22),mix(.46),mix(.72),mix(1)];
  const rr=(X,Y,f,st)=>{x.beginPath();x.roundRect(X,Y,C,C,6);if(f){x.fillStyle=f;x.fill()}if(st){x.strokeStyle=css("--line");x.lineWidth=2;x.stroke()}};
  x.textBaseline="top";x.font=`400 26px ${F}`;x.fillStyle=css("--ink3");CAL.months.forEach(m=>x.fillText(m.label,m.col*ST,4));
  CAL.cells.forEach((d,i)=>{const n=i+CAL.off,X=Math.floor(n/7)*ST,Y=T+(n%7)*ST;if(d.f){x.setLineDash([5,5]);x.globalAlpha=.45;rr(X,Y,null,1);x.globalAlpha=1;x.setLineDash([])}else rr(X,Y,col[d.l],d.l===0)});
  const ly=T+7*ST+22;x.fillStyle=css("--ink3");x.fillText(t("cal_less"),0,ly);let lx=x.measureText(t("cal_less")).width+14;
  col.forEach((f,i)=>{rr(lx,ly,f,i===0);lx+=ST});x.fillStyle=css("--ink3");x.fillText(t("cal_more"),lx+7,ly);
  return c;
}
function renderCal(){
  const A=D.anual;if(!A||!A.dia){$("calCard").hidden=true;return}
  const yr=S.calYear==="prev"?D.anio-1:D.anio,seg=(id,o,c)=>{$(id).innerHTML=o.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${c===v}">${esc(l)}</button>`).join("")};
  seg("calYear",[["cur",String(D.anio)],["prev",String(D.anio-1)]],S.calYear);seg("calLayer",[["all",t("cal_all")],["kev",t("cal_kev")]],S.calLayer);
  const val={};
  if(S.calLayer==="kev")D.kev.forEach(k=>{if(k[4].startsWith(String(yr)))val[k[4]]=(val[k[4]]||0)+1});
  else if(yr===D.anio)Object.entries(A.dia).forEach(([d,a])=>val[d]=a.reduce((x,v)=>x+v,0));
  else Object.assign(val,D.diaPrev||{});
  const vs=Object.values(val).filter(v=>v>0).sort((a,b)=>a-b),q=p=>vs.length?vs[Math.min(vs.length-1,Math.floor(vs.length*p))]:0,th=S.calLayer==="kev"?[1,2,3,5]:[1,q(.4),q(.7),q(.9)];
  const lvl=v=>!v?0:v>=th[3]?4:v>=th[2]?3:v>=th[1]?2:1,cut=D.generado.slice(0,10),first=new Date(Date.UTC(yr,0,1)),off=first.getUTCDay();
  let h="",mh="",peak=["",0],n=0;CAL={off,cells:[],months:[]};
  for(let i=0;i<off;i++)h+='<i class="e"></i>';
  for(let d=new Date(first);d.getUTCFullYear()===yr;d.setUTCDate(d.getUTCDate()+1),n++){
    const k=d.toISOString().slice(0,10),v=val[k]||0;if(v>peak[1])peak=[k,v];
    if(d.getUTCDate()===1){mh+=`<span style="left:${Math.floor((n+off)/7)*16}px">${esc(mon(k.slice(0,7)))}</span>`;CAL.months.push({col:Math.floor((n+off)/7),label:mon(k.slice(0,7))})}CAL.cells.push({k,v,l:lvl(v),f:k>cut});
    h+=`<i class="${k>cut?"lf":"l"+lvl(v)}" title="${esc(dfm(k,{day:"2-digit",month:"short"}))}: ${nf(v)}"></i>`}
  $("cal").innerHTML=h;$("calMonths").innerHTML=mh;
  $("calWd").innerHTML=[0,1,2,3,4,5,6].map(i=>`<span>${esc(new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",weekday:"narrow"}).format(new Date(Date.UTC(2023,0,1+i))))}</span>`).join("");
  $("cal_s").textContent=peak[1]?t("cal_s",{d:dfm(peak[0],{day:"numeric",month:"long"}),n:nf(peak[1])}):"";
}
/* ---------- Comparativo anual ---------- */
function cmpData(){
  const H=D.hist,ys=H.anios.map(String),cur=String(D.anio),K={},KR={},Z={},DY={};
  ys.forEach(y=>{K[y]=Array(12).fill(0);KR[y]=Array(12).fill(0);Z[y]=Array(12).fill(0);DY[y]=Array.from({length:12},()=>[])});
  D.kev.forEach(k=>{const y=k[4].slice(0,4);if(!K[y])return;const m=+k[4].slice(5,7)-1;K[y][m]++;if(k[6])KR[y][m]++;if(k[5]){const d=dd(k[5],k[4]);if(d<=0)Z[y][m]++;DY[y][m].push(Math.max(0,d))}});
  const curM=+D.generado.slice(5,7),lastFull=curM-1;
  return {ys,cur,curM,lastFull,m:{cve:H.cve,crit:H.crit,kev:K,krw:KR,zero:Z,rw:H.rw},DY};
}
function renderCmp(){
  if(!D.hist){$("comparativo").hidden=true;return}
  const C=cmpData(),sum=(a,n)=>(a||[]).slice(0,n).reduce((x,y)=>x+y,0);
  if(C.lastFull<1)S.cmpMode="full";
  const ytd=S.cmpMode==="ytd",n=ytd?C.lastFull:12,mk2=(id,opts,curV)=>{$(id).innerHTML=opts.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${String(curV)===String(v)}">${esc(l)}</button>`).join("")};
  mk2("cmpMode",(C.lastFull>=1?[["ytd",t("cmp_ytd")]]:[]).concat([["full",t("cmp_full")]]),S.cmpMode);
  const mname=i=>new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",month:"long"}).format(new Date(Date.UTC(2024,i,15)));
  const rows=[["cve","cm_cve",""],["crit","cm_crit","cm_crit_s"],["kev","cm_kev","cm_kev_s"],["krw","cm_krw",""],["zero","cm_zero","cm_zero_s"],["med","cm_med","cm_med_s"],["rw","cm_rw","cm_rw_s"]];
  const val=(k,y)=>k==="med"?med(C.DY[y].slice(0,n).flat()):sum(C.m[k][y],n);
  let h=`<div class="hd">${esc(t("cmp_ind"))}</div>`+C.ys.map(y=>`<div class="hd r${y===C.cur?" cur":""}"><b>${y}</b><span>${esc(ytd?t("cmp_rng",{a:mon("2024-01"),b:mon("2024-"+String(n).padStart(2,"0"))}):(y===C.cur?t("cmp_part"):t("cmp_all")))}</span></div>`).join("");
  rows.forEach(([k,lb,sb],ri)=>{const last=ri===rows.length-1?" last":"";
    h+=`<div class="lb${last}"><span>${esc(t(lb))}</span>${sb?`<small>${esc(t(sb))}</small>`:""}</div>`;
    C.ys.forEach((y,i)=>{const v=val(k,y),pv=i?val(k,C.ys[i-1]):null;let vr="";
      if(pv!=null&&pv>0&&v!=null&&(ytd||y!==C.cur)){const ch=(v-pv)/pv,bad=k==="med"?ch<0:ch>0;vr=`<span class="var ${Math.abs(ch)<.005?"":bad?"up":"down"}">${ch>0?"▲":ch<0?"▼":"="} ${pc(Math.abs(ch),Math.abs(ch)<.1?1:0)}</span>`}
      h+=`<div class="r${y===C.cur?" cur":""}${last}"><span class="val">${v==null?"–":nf(v,k==="med"?1:0)}</span>${vr}</div>`})});
  $("cmpTable").innerHTML=h;
  $("cmp_note").textContent=(ytd?t("cmp_note_ytd",{m:mname(n-1),y:C.cur}):t("cmp_note_full",{y:C.cur}))+" "+t("cmp_critcav")+" "+t("cmp_rwcav")+" ▲▼ "+t("arr_leg");
  const mets=[["cve","cm_cve"],["crit","cm_crit"],["kev","cm_kev"],["rw","cm_rw"]];
  mk2("cmpMetric",mets.map(([k,l])=>[k,t(l)]),S.cmpMetric);
  mk2("cmpAcc",[["1",t("cmp_acc")],["0",t("cmp_mon")]],S.cmpAcc?"1":"0");
  $("cmp_cs").textContent=t("cmp_cs",{y:C.cur});
  const k=S.cmpMetric,y0=C.ys[C.ys.length-2],nn=Math.max(1,C.lastFull),a=sum(C.m[k][C.cur],nn),b=sum(C.m[k][y0],nn);
  $("pl_cmp").innerHTML=b>0?t(a>=b?"pl_cmp_up":"pl_cmp_dn",{m:mname(nn-1),y:C.cur,y0,v:"<b>"+nf(a)+"</b>",k:esc(t(mets.find(x=>x[0]===k)[1])),p:"<b>"+pc(Math.abs(a-b)/b,1)+"</b>"}):"";
  const i=charts.findIndex(c=>c.canvas.id==="chCmp");if(i>=0){charts[i].destroy();charts.splice(i,1)}
  const cols=[css("--p4b"),css("--p3"),css("--accent"),css("--p1")];
  mk("chCmp",{type:"line",data:{labels:Array.from({length:12},(_,j)=>mon("2024-"+String(j+1).padStart(2,"0"))),datasets:C.ys.map((y,j)=>{let acc=0;const d=(C.m[k][y]||[]).slice(0,y===C.cur?C.curM:12).map(v=>S.cmpAcc?(acc+=v):v);const isC=y===C.cur;return {label:y,data:d,borderColor:cols[j%4],backgroundColor:cols[j%4],borderWidth:isC?3:2,pointRadius:isC?3:0,pointHoverRadius:4,tension:.25,
      segment:{borderDash:c=>isC&&c.p1DataIndex===C.curM-1?[6,4]:undefined}}})},
    options:baseOpts({})});
}
const REG={na:["US","CA","MX"],ca:["GT","BZ","SV","HN","NI","CR","PA","CU","DO","HT","JM","TT","BS","BB","AG","DM","GD","KN","LC","VC","PR"],sa:["CO","VE","EC","PE","BO","CL","AR","UY","PY","BR","GY","SR"]};
function cname(cc){try{return new Intl.DisplayNames([LOC[lang]],{type:"region"}).of(cc)}catch(e){return cc}}
function regionAgg(ccs){
  const m={},g={},s={};let n=0,withV=0;
  ccs.forEach(cc=>{const c=D.ransomware[cc];if(!c)return;n+=c.n;if(c.n)withV++;Object.entries(c.m).forEach(([k,v])=>m[k]=(m[k]||0)+v);c.g.forEach(([k,v])=>g[k]=(g[k]||0)+v);(c.s||[]).forEach(([k,v])=>s[k]=(s[k]||0)+v)});
  return {n,withV,m,g:Object.entries(g).sort((a,b)=>b[1]-a[1]),s:Object.entries(s).sort((a,b)=>b[1]-a[1])};
}
// Sitios oficiales comprobados el 4 de diciembre de 2026
const CSIRT={US:["CISA","https://www.cisa.gov/"],CA:["Canadian Centre for Cyber Security","https://www.cyber.gc.ca/"],MX:["CERT-MX","https://www.gob.mx/gncertmx"],CO:["ColCERT","https://www.colcert.gov.co/"],BR:["CERT.br","https://www.cert.br/"],AR:["CERT.ar","https://www.argentina.gob.ar/ciberseguridad/certar"],CL:["CSIRT de Gobierno","https://www.csirt.gob.cl/"],PE:["CNSD","https://www.gob.pe/cnsd"],EC:["EcuCERT","https://www.ecucert.gob.ec/"],UY:["CERTuy","https://www.gub.uy/centro-nacional-respuesta-incidentes-seguridad-informatica/"],PY:["CERT-PY","https://www.cert.gov.py/"],BO:["CGII","https://www.cgii.gob.bo/"],DO:["CNCS","https://cncs.gob.do/"],VE:["VenCERT (SUSCERTE)","https://www.suscerte.gob.ve/"],GY:["CIRT.GY","https://cirt.gy/"],TT:["TT-CSIRT","https://www.ttcsirt.gov.tt/"]};
// Tendencia de un país: últimos 3 meses completos frente a los 3 anteriores
function trend(c){const cm=D.generado.slice(0,7),ms=Object.keys(D.cvePorMes).sort().filter(m=>m<cm);if(ms.length<6)return null;const s=a=>a.reduce((x,m)=>x+(c.m[m]||0),0),a=s(ms.slice(-3)),b=s(ms.slice(-6,-3));return b>=5?(a-b)/b:null}
function renderRegion(){
  const y=String(D.anio),all=[...REG.na,...REG.ca,...REG.sa],ccs=(S.reg==="all"?all:REG[S.reg]).filter(cc=>D.ransomware[cc]);
  if(S.cc&&!ccs.includes(S.cc))S.cc=null;
  $("regs").innerHTML=["all","na","ca","sa"].map(k=>`<button type="button" data-reg="${k}" aria-pressed="${S.reg===k}">${esc(t("rg_"+k))}</button>`).join("");
  const A=regionAgg(ccs),peak=Object.entries(A.m).sort((a,b)=>b[1]-a[1])[0];
  $("kpisR").innerHTML=kpi(nf(A.n),t("rg_k1",{y}),1)+kpi(nf(A.withV)+" / "+nf(ccs.length),t("rg_k2"))+kpi(A.g.length?A.g[0][0]:"–",t("rg_k3"))+kpi(peak?mon(peak[0])+" · "+nf(peak[1]):"–",t("rg_k4"));
  const rk=ccs.map(cc=>[cc,D.ransomware[cc].n]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,rk.length?rk[0][1]:1);
  $("countries").innerHTML=rk.map(([cc,n])=>`<button type="button" data-cc="${cc}" aria-pressed="${S.cc===cc}"${S.cc===cc?' style="font-weight:600"':""}><span class="nm">${esc(cname(cc))}</span><span class="bar"><i style="width:${n?Math.max(1.5,n/mx*100):0}%"></i></span><span class="num">${nf(n)}${(()=>{const tr=trend(D.ransomware[cc]);return tr==null||Math.abs(tr)<.005?"":` <small class="${tr>0?"up":"down"}">${tr>0?"▲":"▼"}${pc(Math.abs(tr),0)}</small>`})()}</span></button>`).join("");
  const Dt=S.cc?regionAgg([S.cc]):A;
  const sx=Dt.s.slice(0,6),sm=Math.max(1,sx.length?sx[0][1]:1);$("rg_s_h").hidden=!sx.length;
  $("sectors").innerHTML=sx.map(([k,v])=>`<div style="display:grid;grid-template-columns:minmax(90px,38%) 1fr auto;gap:8px;align-items:center;font-size:13.5px"><span class="nm">${esc(k)}</span><span class="bar"><i style="width:${Math.round(v/sm*100)}%"></i></span><span class="num">${nf(v)}</span></div>`).join("");
  $("csirts").innerHTML=(S.cc?[S.cc]:ccs).filter(cc=>CSIRT[cc]).map(cc=>`<a href="${CSIRT[cc][1]}" target="_blank" rel="noopener">${esc(CSIRT[cc][0])} <small>${esc(cname(cc))}</small></a>`).join("")+`<a href="https://csirtamericas.org/" target="_blank" rel="noopener">CSIRTAmericas <small>${esc(t("cs_reg"))}</small></a>`;
  $("rg_title").textContent=(S.cc?cname(S.cc):t("rg_"+S.reg))+" · "+nf(Dt.n)+" "+t("rg_n");
  const gx=Dt.g.slice(0,8),gm=Math.max(1,gx.length?gx[0][1]:1);
  $("groups").innerHTML=gx.length?gx.map(([k,v])=>`<div style="display:grid;grid-template-columns:minmax(90px,38%) 1fr auto;gap:8px;align-items:center;font-size:13.5px"><span class="nm">${esc(k)}</span><span class="bar"><i style="width:${Math.round(v/gm*100)}%"></i></span><span class="num">${nf(v)}</span></div>`).join(""):`<div class="sub">${esc(t("rg_no"))}</div>`;
  drawReg(Dt);
}
function drawReg(Dt){
  const i=charts.findIndex(c=>c.canvas.id==="chReg");if(i>=0){charts[i].destroy();charts.splice(i,1)}
  const ms=Object.keys(D.cvePorMes).sort();
  mk("chReg",{type:"bar",data:{labels:ms.map(mon),datasets:[{label:t("rg_n"),data:ms.map(m=>Dt.m[m]||0),backgroundColor:ms.map(m=>m===D.generado.slice(0,7)?css("--accent-mid"):css("--accent")),borderRadius:5,maxBarThickness:34}]},
    options:baseOpts({plugins:{legend:{display:false}},scales:{x:{grid:{display:false},border:{color:css("--line")}},y:{grid:{color:css("--line")},border:{display:false},beginAtZero:true,ticks:{precision:0,callback:v=>nf(v)}}}})});
}
function renderMethod(){
  const R=[[1,"ru1",["ru1a","ru1b","ru1c"]],[2,"ru2",["ru2a","ru2b","ru2c"]],[3,"ru3",["ru3a","ru3b"]],[4,"ru4",["ru4a"]]];
  $("rules").innerHTML=R.map(([p,k,ls])=>`<div class="rule"><div><span class="pill p${p}">P${p}</span> <b style="font-weight:500">${esc(t(k))}</b></div><ul>${ls.map(l=>`<li>${esc(t(l))}</li>`).join("")}</ul></div>`).join("");
  const X=D.exploits,lk=(u,x)=>`<a href="${u}" target="_blank" rel="noopener">${esc(x)}</a>`;
  const src=[[lk("https://nvd.nist.gov/",t("s1")),t("s1d",{n:nf(D.peticionesNvd)})],[lk("https://www.cisa.gov/known-exploited-vulnerabilities-catalog",t("s2")),t("s2d",{n:nf(D.kevCatalogo.total),v:D.kevCatalogo.version})],[lk("https://www.first.org/epss/",t("s3")),t("s3d",{m:D.epss.modelo,d:dfm(D.epss.fecha)})],[lk("https://github.com/cisagov/vulnrichment",t("s4")),t("s4d",{a:nf(D.ssvc.consultados),b:nf(D.ssvc.conDatos)})],
    [esc(t("s5"))+": "+lk("https://github.com/projectdiscovery/nuclei-templates","Nuclei")+", "+lk("https://github.com/rapid7/metasploit-framework","Metasploit")+", "+lk("https://www.exploit-db.com/","Exploit-DB"),t("s5d",{a:nf(X.nuclei),b:nf(X.metasploit),c:nf(X.exploitdb)})],[esc(t("s6"))+": "+lk("https://www.ransomware.live/","ransomware.live"),t("s6d")]];
  $("sources").innerHTML=src.map(([k,d])=>`<div class="card"><h3>${k}</h3><div class="sub">${esc(d)}</div></div>`).join("");
  // validación: qué prioridad tendrían sin la confirmación del KEV las CVE del período que ya están en él
  if(!PEND){const kv=D.filas.filter(r=>r[6]),w=kv.map(r=>{const c=r.slice();c[6]=0;c[12]="";return basePrio(c,S.t1,S.t2).p}),a=w.filter(p=>p<=2).length;
    $("va_k").innerHTML=kpi(nf(kv.length),t("va_k1"),1)+kpi(nf(a),t("va_k2"))+kpi(nf(kv.length-a),t("va_k3"));
    $("va_p").innerHTML=kv.length?t("va_p",{n:"<b>"+nf(kv.length)+"</b>",a:"<b>"+nf(a)+"</b>",b:"<b>"+nf(kv.length-a)+"</b>"}):""}
  const V=D.validacion||{},va=V.actual,vb=V.anterior,vm=k=>new Intl.DateTimeFormat(LOC[lang],{timeZone:"UTC",month:"long",year:"numeric"}).format(new Date(k+"-15T00:00:00Z"));
  $("va_n").textContent=va?t("va_n",{d:dfm(va.desde),m:vm(va.mes),p2:nf(va.p2),p3:nf(va.p3),k2:nf(va.kev2),k3:nf(va.kev3)})+(vb?t("va_prev",{m:vm(vb.mes),p2:nf(vb.p2),p3:nf(vb.p3),k2:nf(vb.kev2),k3:nf(vb.kev3)}):t("va_prev0")):"";
  $("chlog").innerHTML=[["2026-12-04","cl3"],["2026-11-30","cl2"],["2026-11-26","cl1"]].map(([d,k])=>`<div class="row" style="grid-template-columns:auto 1fr"><span class="num" style="color:var(--ink2);font-size:13px;white-space:nowrap">${esc(dfm(d))}</span><span class="t">${esc(t(k))}</span></div>`).join("");
  $("schema").innerHTML=[["data.json","da_1"],["filas.json","da_2"],["detalle/00.json … 31.json","da_3","detalle/00.json"],["epss_alto.json","da_4"],["validacion.json","da_5"]].map(([f,k,h])=>`<tr><td><a class="mono" href="${h||f}" target="_blank" rel="noopener">${esc(f)}</a></td><td>${esc(t("da_obj"))}</td><td>${esc(t(k))}</td></tr>`).join("");
  $("ft_l").textContent=t("ft_l",{d:dtm(D.generado)});
}
function renderAll(){renderStatic();if(!D)return;compute();renderPanorama();renderExtras();renderList();if(!PEND)renderSummaries();renderMethod();drawCharts()}
// Primera pantalla: solo lo que no depende de la lista (titular, franja de hoy, tarjetas y textos)
function renderFirst(){renderStatic();compute();renderPanorama();renderExtras();renderList()}
function relist(){compute();renderHoy();renderList();renderSummaries();renderMethod();drawDay()}

/* ---------- Exportar ---------- */
function tableText(sep){
  const q=v=>{v=String(v==null?"":v);return sep===","?'"'+v.replace(/"/g,'""')+'"':v.replace(/[\t\n]/g," ")};
  const head=[t("th_p"),"CVE",t("th_pub"),"CVSS",t("f_sev"),"EPSS",t("pctl",{p:""}).trim(),"KEV",t("rw"),t("f_x"),"SSVC",t("th_prod"),t("th_due"),t("th_why"),t("th_desc")];
  const out=[head.map(q).join(sep)];
  listed().forEach(({r,pr})=>out.push([ "P"+pr.p,r[0],r[1].slice(0,10),r[2]??"",r[3],r[4]??"",r[5]??"",r[6]?1:0,r[7]?1:0,[r[13]&1?"Nuclei":"",r[13]&2?"Metasploit":"",r[13]&4?"Exploit-DB":""].filter(Boolean).join(" "),r[12],(r[8]+" "+r[9]).trim(),dueOf(r),reason(r,pr),(()=>{const f=DET.f[r[0]]||[];return lang==="es"&&f[1]?f[1]:f[0]||""})()].map(q).join(sep)));
  return out.join("\n");
}
let downloads=null;
async function saveCsv(){
  const data="﻿"+tableText(","),filename="vulnerabilidades-priorizadas-"+D.generado.slice(0,10)+".csv";
  if(!downloads){try{const u=URL.createObjectURL(new Blob([data],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);toast(t("saved"))}catch(e){copyText(tableText("\t"))}return}
  try{await downloads.save({filename,data});toast(t("saved"))}
  catch(e){try{await downloads.save({filename,data:new Blob([data],{type:"text/csv"})});toast(t("saved"))}catch(e2){copyText(tableText("\t"))}}
}

/* ---------- Descargar gráfica como imagen con logo ---------- */
async function saveBlob(filename,blob){
  if(downloads){await downloads.save({filename,data:blob});return}
  const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);
}
function wrapText(x,text,maxW){const out=[];let line="";String(text||"").split(/\s+/).forEach(w=>{const tr=line?line+" "+w:w;if(x.measureText(tr).width>maxW&&line){out.push(line);line=w}else line=tr});if(line)out.push(line);return out}
async function exportChart(btn){
  const card=btn.closest(".card"),cv=card&&card.querySelector("canvas"),chart=cv&&Chart.getChart(cv),isCal=!!card&&card.id==="calCard";if(!chart&&!(isCal&&CAL))return;
  btn.disabled=true;const old=chart?chart.options.devicePixelRatio:0,on=id=>((document.querySelector("#"+id+' [aria-pressed="true"]')||{}).textContent||"");
  try{
    let title=(card.querySelector("h3")||{}).textContent||"";if(isCal)title+=" · "+on("calYear")+" · "+on("calLayer");else if(cv.id==="chCmp")title+=" · "+on("cmpMetric")+" ("+on("cmpAcc").toLowerCase()+")";else if(cv.id==="chMonth")title+=" · "+on("mRange");const sub=(card.querySelector(".sub")||{}).textContent||"";
    const dark=css("--logo-dark")==="block",W=1600,P=64,F=css("--font"),sec=(card.closest("section")||{}).id;
    const srcs=sec==="region"?"ransomware.live":sec==="comparativo"?"NVD, CISA KEV, ransomware.live":"NVD, CISA KEV, EPSS";
    // Se captura a un tamaño fijo para que todas las imágenes salgan con la misma proporción y letra legible
    let snap;
    if(isCal)snap=calSnap();
    else{const box=cv.parentElement,prev=box.style.cssText;
      box.style.width="760px";box.style.height="400px";chart.options.devicePixelRatio=2.5;chart.resize();
      snap=document.createElement("canvas");snap.width=cv.width;snap.height=cv.height;snap.getContext("2d").drawImage(cv,0,0);
      box.style.cssText=prev;chart.options.devicePixelRatio=old;chart.resize()}
    const cw=W-2*P,chh=Math.round(cw*snap.height/snap.width);
    const logo=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=dark?"logo-dark.svg":"logo-light.svg"});
    const m=document.createElement("canvas").getContext("2d");
    m.font=`600 40px ${F}`;const tl=wrapText(m,title,cw);m.font=`400 25px ${F}`;const sl=wrapText(m,sub,cw);m.font=`600 36px ${F}`;const hl=wrapText(m,(card.querySelector(".one")||{}).textContent||"",cw),hH=hl.length?hl.length*46+14:0;
    const LH=56,top=P+LH+40,tH=tl.length*50,sH=sl.length?sl.length*34+8:0,H=top+tH+hH+sH+26+chh+34+30+P-10;
    const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
    x.fillStyle=css("--surface");x.fillRect(0,0,W,H);
    x.fillStyle=css("--accent");x.fillRect(0,0,W,8);
    if(logo)x.drawImage(logo,P,P,Math.round(LH*508/194),LH);
    x.textBaseline="top";x.fillStyle=css("--ink3");x.font=`500 24px ${F}`;x.textAlign="right";x.fillText("vicarius.io",W-P,P+16);x.textAlign="left";
    let y=top;x.fillStyle=css("--ink");x.font=`600 40px ${F}`;tl.forEach(l=>{x.fillText(l,P,y);y+=50});
    if(hl.length){y+=14;x.fillStyle=css("--p1");x.font=`600 36px ${F}`;hl.forEach(l=>{x.fillText(l,P,y);y+=46})}
    if(sl.length){y+=8;x.fillStyle=css("--ink2");x.font=`400 25px ${F}`;sl.forEach(l=>{x.fillText(l,P,y);y+=34})}
    y+=26;x.drawImage(snap,P,y,cw,chh);y+=chh+34;
    x.fillStyle=css("--line");x.fillRect(P,y-16,cw,2);
    x.fillStyle=css("--ink3");x.font=`400 22px ${F}`;x.fillText(t("img_src",{s:srcs,d:dtm(D.generado)}),P,y);
    const blob=await new Promise(res=>c.toBlob(res,"image/png"));if(!blob)throw new Error("blob");
    const slug=title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,50)||"grafica";
    await saveBlob(`vicarius-${slug}-${D.generado.slice(0,10)}.png`,blob);toast(t("saved"));
  }catch(e){toast(t("img_err"))}
  finally{if(chart){chart.options.devicePixelRatio=old;chart.resize()}btn.disabled=false}
}
function chartRows(card){
  const cv=card&&card.querySelector("canvas"),chart=cv&&Chart.getChart(cv),isCal=!!card&&card.id==="calCard";if(!chart&&!(isCal&&CAL))return null;
  const cell=v=>Array.isArray(v)?v.map(x=>nf(x,1)).join(" – "):v,ds=chart?chart.data.datasets.map(d=>d.$raw?{label:d.label,data:d.$raw}:d).concat(chart.$csv||[]):[];
  if(isCal)return {head:[t("cal_day"),(document.querySelector('#calLayer [aria-pressed="true"]')||{}).textContent||""],rows:CAL.cells.filter(d=>!d.f).map(d=>[d.k,d.v])};
  return {head:["",...ds.map(d=>d.label||"")],rows:(chart.$rows||chart.data.labels||[]).map((l,i)=>[Array.isArray(l)?l.slice(0,-1).join(" ")+" · "+l[l.length-1]:l,...ds.map(d=>cell(d.data[i]))])};
}
async function exportCsv(btn){
  const card=btn.closest(".card"),R=chartRows(card);if(!R)return;
  const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"',rows=[R.head].concat(R.rows).map(r=>r.map(q).join(","));
  const title=(card.querySelector("h3")||{}).textContent||"grafica",slug=title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,50)||"grafica";
  try{await saveBlob(`vicarius-${slug}-${D.generado.slice(0,10)}.csv`,new Blob(["\ufeff"+rows.join("\n")],{type:"text/csv;charset=utf-8"}));toast(t("saved"))}catch(e){copyText(rows.join("\n"))}
}
// "Ver como tabla": los mismos datos del gráfico en una tabla HTML (el calendario se resume por mes)
function closeTables(){document.querySelectorAll(".tbl").forEach(e=>e.remove());document.querySelectorAll('.dl[data-act="tbl"]').forEach(b=>{b.setAttribute("aria-expanded","false");b.textContent=t("b_tbl")})}
function toggleTable(btn){
  const card=btn.closest(".card"),old=card.querySelector(".tbl");
  if(old){old.remove();btn.setAttribute("aria-expanded","false");btn.textContent=t("b_tbl");return}
  let R=chartRows(card);if(!R)return;
  if(card.id==="calCard"){const m={};R.rows.forEach(([d,v])=>{m[d.slice(0,7)]=(m[d.slice(0,7)]||0)+v});R={head:[t("cal_month"),R.head[1]],rows:Object.entries(m).map(([k,v])=>[monY(k),v])}}
  const fmt=v=>typeof v==="number"?nf(v,Number.isInteger(v)?0:1):v==null?"–":esc(v),cap=(card.querySelector("h3")||{}).textContent||"";
  const w=document.createElement("div");w.className="tbl";w.tabIndex=0;
  w.innerHTML=`<table><caption class="sr">${esc(cap)}</caption><thead><tr>${R.head.map(h=>`<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${R.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td class="num">${fmt(c)}</td>`:`<th scope="row" style="position:static;font-weight:400;background:transparent;color:var(--ink)">${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table>`;
  btn.closest(".acts").after(w);btn.setAttribute("aria-expanded","true");btn.textContent=t("b_tblx");
}
document.querySelectorAll(".chart").forEach(ch=>{const card=ch.closest(".card"),cv=ch.querySelector("canvas");if(card&&!card.id)card.id="g-"+cv.id;const w=document.createElement("div");w.className="acts";
  [["img","b_img"],["csv","b_csvc"],["tbl","b_tbl"],["link","b_link"]].forEach(([a,k])=>{const b=document.createElement("button");b.type="button";b.className="dl";b.dataset.act=a;if(a==="tbl")b.setAttribute("aria-expanded","false");else b.dataset.i18n=k;w.appendChild(b)});ch.after(w)});
document.addEventListener("click",e=>{const b=e.target.closest(".dl");if(!b)return;const a=b.dataset.act;if(a==="img")exportChart(b);else if(a==="csv")exportCsv(b);else if(a==="tbl")toggleTable(b);else copyText(location.origin+location.pathname+"?lang="+lang+"#"+b.closest(".card").id)});

/* ---------- Eventos ---------- */
function setLang(l){lang=l;try{localStorage.setItem("vx_lang",l)}catch(e){}
  // el idioma vive en la URL (?lang=) para que el enlace se pueda compartir
  try{const u=new URL(location.href);u.searchParams.set("lang",l);history.replaceState(null,"",u)}catch(e){}
  renderAll()}
/* ---------- Estado de la lista en la URL: #lista?p=P1&kev=1&cve=CVE-… ---------- */
function hashState(){const p=new URLSearchParams();if(S.p)p.set("p","P"+S.p);if(S.s)p.set("sev",S.s);if(S.kev)p.set("kev","1");if(S.x)p.set("exp","1");if(S.chg)p.set("epss7","1");if(S.q.trim())p.set("q",S.q.trim());if(S.open)p.set("cve",S.open);if(S.page)p.set("pg",S.page+1);if(S.sort.k!=="prio"||S.sort.d<0)p.set("sort",S.sort.k+(S.sort.d>0?"-a":"-d"));if(S.per!==25)p.set("n",S.per);const s=p.toString();return s?"#lista?"+s:""}
function writeHash(){try{const h=hashState();history.replaceState(null,"",location.pathname+location.search+(h||(location.hash.startsWith("#lista")?"#lista":location.hash)))}catch(e){}}
function readHash(){
  const h=location.hash;if(!h.startsWith("#lista?"))return false;
  const p=new URLSearchParams(h.slice(7)),pp=(p.get("p")||"").replace(/^P/i,""),sv=(p.get("sev")||"").toUpperCase(),c=(p.get("cve")||"").toUpperCase(),pg=parseInt(p.get("pg"),10);
  S.p=/^[1-4]$/.test(pp)?pp:"";S.s=["CRITICAL","HIGH","MEDIUM","LOW","NONE"].includes(sv)?sv:"";S.kev=p.get("kev")==="1";S.x=p.get("exp")==="1";S.chg=p.get("epss7")==="1";S.q=(p.get("q")||"").slice(0,80);
  S.open=/^CVE-\d{4}-\d+$/.test(c)?c:null;S.page=pg>1?pg-1:0;{const so=/^(prio|pub|cvss|epss|due)-([ad])$/.exec(p.get("sort")||""),n=+p.get("n");S.sort=so?{k:so[1],d:so[2]==="a"?1:-1}:{k:"prio",d:1};S.per=[25,50,100].includes(n)?n:25}
  if(S.open){const i=listed().findIndex(x=>x.r[0]===S.open);if(i>=0)S.page=Math.floor(i/S.per)}
  syncCtl();TOUCH=true;return true;
}
$("langs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setLang(b.dataset.lang)});
$("theme").addEventListener("click",()=>{const dark=css("--logo-dark")==="block";document.documentElement.setAttribute("data-tema",dark?"light":"dark")});
new MutationObserver(()=>{renderStatic();if(D)drawCharts()}).observe(document.documentElement,{attributes:true,attributeFilter:["data-tema"]});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{renderStatic();if(D)drawCharts()});
document.querySelectorAll(".nav a,.logo").forEach(a=>a.addEventListener("click",e=>{const el=document.querySelector(a.getAttribute("href"));if(el){e.preventDefault();el.scrollIntoView({block:"start"})}}));
const bind=(id,ev,fn)=>$(id).addEventListener(ev,fn);
bind("fQ","input",e=>{TOUCH=true;S.q=e.target.value;S.page=0;renderTable()});
bind("fP","change",e=>{TOUCH=true;S.p=e.target.value;S.page=0;renderTable()});
bind("fS","change",e=>{TOUCH=true;S.s=e.target.value;S.page=0;renderTable()});
bind("fK","change",e=>{TOUCH=true;S.kev=e.target.checked;S.page=0;renderTable()});
bind("fX","change",e=>{TOUCH=true;S.x=e.target.checked;S.page=0;renderTable()});
bind("fC","change",e=>{TOUCH=true;S.chg=e.target.checked;S.page=0;renderTable()});
bind("fCrit","change",e=>{S.crit=e.target.value;relist()});
bind("fExp","change",e=>{S.exp=e.target.value;relist()});
bind("t1","input",e=>{S.t1=+e.target.value/100;if(S.t2>=S.t1){S.t2=Math.max(.02,S.t1-.05);$("t2").value=S.t2*100}relist()});
bind("t2","input",e=>{S.t2=Math.min(+e.target.value/100,S.t1-.01);relist()});
bind("pTabs","click",e=>{const b=e.target.closest("button");if(!b)return;TOUCH=true;S.p=b.dataset.p;S.page=0;$("fP").value=S.p;renderTable();const n=$("pTabs").querySelector(`[data-p="${S.p}"]`);if(n)n.focus({preventScroll:true})});
bind("thead","click",e=>{const b=e.target.closest(".ths");if(!b)return;TOUCH=true;const k=b.dataset.sort;S.sort=S.sort.k===k?{k,d:-S.sort.d}:{k,d:SORTS[k]};S.page=0;renderTable();const n=$("thead").querySelector(`[data-sort="${k}"]`);if(n)n.focus({preventScroll:true})});
bind("fChips","click",e=>{const b=e.target.closest("[data-clear]");if(!b)return;TOUCH=true;const k=b.dataset.clear;if(k==="q"||k==="p"||k==="s")S[k]="";else if(k==="hm"||k==="prod")S[k]=null;else S[k]=false;S.page=0;syncCtl();renderList()});
bind("fN","change",e=>{TOUCH=true;S.per=+e.target.value;S.page=0;renderTable()});
bind("bFilt","click",()=>{const o=$("fPanel").classList.toggle("open");$("bFilt").setAttribute("aria-expanded",o?"true":"false")});
bind("pgPrev","click",()=>{TOUCH=true;S.page--;renderTable()});bind("pgNext","click",()=>{TOUCH=true;S.page++;renderTable()});
bind("bReset","click",()=>{TOUCH=true;Object.assign(S,{q:"",p:"",s:"",kev:false,x:false,chg:false,page:0,hm:null,prod:null,open:null});$("fQ").value="";$("fP").value="";$("fS").value="";$("fK").checked=$("fX").checked=$("fC").checked=false;renderList()});
bind("bCopy","click",()=>ensureAllDet().catch(()=>{}).then(()=>copyText(tableText("\t"))));
bind("bCsv","click",()=>ensureAllDet().catch(()=>{}).then(saveCsv));
bind("bLink","click",()=>copyText(location.origin+location.pathname+"?lang="+lang+(hashState()||"#lista")));
bind("bMore","click",()=>setMore(!S.more));
function setMore(v){S.more=v;$("more").hidden=!v;renderStatic();if(v)requestAnimationFrame(()=>charts.forEach(c=>c.resize()))}
$("inicio").addEventListener("click",e=>{const hb=e.target.closest(".hvbtn");if(hb){TOUCH=true;Object.assign(S,{q:hb.dataset.cve,p:"",s:"",kev:false,x:false,chg:false,page:0,hm:null,prod:null,open:null});$("fQ").value=S.q;$("fP").value="";$("fS").value="";$("fK").checked=$("fX").checked=$("fC").checked=false;if(!PEND)renderList();$("tbody").closest(".card").scrollIntoView({block:"start"});return}if(!e.target.closest("#bP1"))return;TOUCH=true;Object.assign(S,{p:"1",page:0,hm:null,prod:null});$("fP").value="1";if(!PEND)renderList();$("lista").scrollIntoView({block:"start"})});
bind("heat","click",e=>{const b=e.target.closest("button");if(!b)return;TOUCH=true;const v={b:+b.dataset.b,s:b.dataset.s};S.hm=S.hm&&S.hm.b===v.b&&S.hm.s===v.s?null:v;S.page=0;renderList();$("tbody").closest(".card").scrollIntoView({block:"nearest"})});
bind("prods","click",e=>{const b=e.target.closest("button");if(!b)return;S.prod=S.prod===b.dataset.prod?null:b.dataset.prod;S.page=0;renderList()});
bind("mRange","click",e=>{const b=e.target.closest("button");if(b){S.mRange=+b.dataset.v;drawCharts()}});
bind("calYear","click",e=>{const b=e.target.closest("button");if(b){S.calYear=b.dataset.v;renderCal()}});
bind("calLayer","click",e=>{const b=e.target.closest("button");if(b){S.calLayer=b.dataset.v;renderCal()}});
bind("cmpMode","click",e=>{const b=e.target.closest("button");if(b){S.cmpMode=b.dataset.v;renderCmp()}});
bind("cmpMetric","click",e=>{const b=e.target.closest("button");if(b){S.cmpMetric=b.dataset.v;renderCmp()}});
bind("cmpAcc","click",e=>{const b=e.target.closest("button");if(b){S.cmpAcc=b.dataset.v==="1";renderCmp()}});
bind("regs","click",e=>{const b=e.target.closest("button");if(b){S.reg=b.dataset.reg;S.cc=null;renderRegion()}});
bind("countries","click",e=>{const b=e.target.closest("button");if(b){S.cc=S.cc===b.dataset.cc?null:b.dataset.cc;renderRegion()}});
const toggleRow=tr=>{TOUCH=true;S.open=S.open===tr.dataset.id?null:tr.dataset.id;renderTable();const n=$("tbody").querySelector(`tr.r[data-id="${tr.dataset.id}"]`);if(n)n.focus({preventScroll:true})};
bind("tbody","click",e=>{const cp=e.target.closest("[data-cp]");if(cp){copyText(cp.dataset.cp);return}if(e.target.closest("a"))return;const tr=e.target.closest("tr.r");if(tr)toggleRow(tr)});
bind("tbody","keydown",e=>{if(e.key==="Enter"||e.key===" "){const tr=e.target.closest("tr.r");if(tr){e.preventDefault();toggleRow(tr)}}});
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>copyText($(b.dataset.copy).textContent)));

/* ---------- Datos: resumen primero, lista después y detalle bajo demanda ---------- */
const bucket=()=>Math.floor(Date.now()/6e5),genKey=()=>D.generado.replace(/\D/g,"");
function getJ(f,key,fresh){return fetch(f+"?"+key,fresh?{cache:"no-store"}:undefined).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})}
const partOf=id=>String((parseInt(String(id).split("-").pop().replace(/\D/g,""),10)||0)%32).padStart(2,"0");
function loadPart(pt){const st=DETP[pt]||(DETP[pt]={done:false,p:null});if(!st.p)st.p=getJ("detalle/"+pt+".json",genKey()).then(j=>{Object.assign(DET.f,j.f);Object.assign(DET.k,j.k);st.done=true}).catch(e=>{st.p=null;throw e});return st.p}
const ensureDet=id=>loadPart(partOf(id));
const ensureAllDet=()=>Promise.all(Array.from({length:32},(_,i)=>loadPart(String(i).padStart(2,"0"))));
function ensureAlto(){return ALTOP||(ALTOP=getJ("epss_alto.json",genKey()).then(j=>{ALTO=new Map(j.cve.map(c=>[c[0],[c[1],c[2]]]))}).catch(e=>{ALTOP=null;throw e}))}
function resetLazy(){DET={f:{},k:{}};DETP={};ALTO=null;ALTOP=null}
async function refreshData(b){b.disabled=true;
  try{const j=await getJ("data.json",Date.now(),true);
    if(j.generado>D.generado){const f=await getJ("filas.json",j.generado.replace(/\D/g,""),true);if(f.generado!==j.generado)throw new Error("desfase");
      j.filas=f.filas;D=j;PEND=false;resetLazy();renderAll();toast(t("ref_new"))}
    else{toast(t("ref_same"));b.disabled=false}}
  catch(e){toast(t("ref_err"));b.disabled=false}}
$("chips").addEventListener("click",e=>{const b=e.target.closest("#bRef");if(b)refreshData(b)});

/* ---------- Navegación: sección activa y anclas ---------- */
function openFor(el){if(el&&$("more").contains(el)&&!S.more)setMore(true)}
function goHash(){const h=location.hash;if(h.length<2)return;if(h.startsWith("#lista?")){if(readHash()){renderList();setTimeout(()=>$("lista").scrollIntoView({block:"start"}),60)}return}
  let el=null;try{el=document.getElementById(decodeURIComponent(h.slice(1)))}catch(e){}if(el){openFor(el);setTimeout(()=>el.scrollIntoView({block:"start"}),80)}}
if("IntersectionObserver" in window){const links={};document.querySelectorAll(".nav a").forEach(a=>{links[a.getAttribute("href").slice(1)]=a});
  const vis=new Set(),nav=document.querySelector(".nav");
  const io=new IntersectionObserver(es=>{es.forEach(e=>{e.isIntersecting?vis.add(e.target.id):vis.delete(e.target.id)});
    const cur=Object.keys(links).find(id=>vis.has(id));Object.entries(links).forEach(([id,a])=>{if(id===cur)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
    if(cur&&nav.scrollWidth>nav.clientWidth){const a=links[cur];nav.scrollTo({left:Math.max(0,a.offsetLeft-nav.offsetLeft-24),behavior:"smooth"})}},{rootMargin:"-45% 0px -50% 0px"});
  Object.keys(links).forEach(id=>{const s=$(id);if(s)io.observe(s)})}

/* ---------- Inicio ---------- */
try{const u=new URLSearchParams(location.search).get("lang"),s=localStorage.getItem("vx_lang");
  if(LANGS.includes(u))lang=u;else if(LANGS.includes(s))lang=s;else{const n=(navigator.language||"es").slice(0,2).toLowerCase();if(n==="pt"||n==="en")lang=n}}catch(e){}
renderStatic();
const pF=getJ("filas.json",bucket()).catch(()=>null);
getJ("data.json",bucket()).then(j=>{
  D=j;D.filas=[];PEND=true;$("state").hidden=true;const sr=$("ssr");if(sr)sr.hidden=true;$("app").hidden=false;renderFirst();
  return pF.then(f=>f&&f.generado===D.generado?f:getJ("filas.json",genKey()));
}).then(f=>{D.filas=f.filas;PEND=false;renderAll();goHash()}).catch(()=>{if(D){$("ls_p").textContent=t("load_err");$("tbody").innerHTML=""}else $("state").textContent=t("load_err")});
window.addEventListener("hashchange",()=>{if(!PEND)goHash()});
if(window.claude&&window.claude.use)window.claude.use("downloads").then(d=>{if(d){downloads=d;$("bCsv").hidden=false}}).catch(()=>{});
else $("bCsv").hidden=false;

/*CONTADOR*/
/* Conteo de visitas del sitio temporal: solo actúa en *.github.io, sin cuentas ni cookies.
   GitHub lleva el número de descargas de dos archivos mínimos alojados en versiones del repositorio:
   v.txt (versión "contador") se pide en cada apertura y u.txt (versión "contador-u") una vez al día (UTC) por navegador.
   Van en versiones distintas para que GitHub cuente cada archivo por separado; la cifra se actualiza unos 10 minutos después.
   La página visitas.html muestra el resultado.
   ?contar=no deja de contar este navegador y ?contar=si lo vuelve a contar. */
(function(){try{
  var m=/^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname),rp=location.pathname.split("/")[1];
  if(!m||!rp||navigator.webdriver)return;
  var q=new URLSearchParams(location.search).get("contar"),no=null,dia=null;
  try{if(q==="no")localStorage.setItem("vx_nocontar","1");else if(q==="si")localStorage.removeItem("vx_nocontar");no=localStorage.getItem("vx_nocontar");dia=localStorage.getItem("vx_dia")}catch(e){}
  if(no)return;
  var B="https://github.com/"+m[1]+"/"+rp+"/releases/download/",hoy=new Date().toISOString().slice(0,10);
  var hit=function(f){fetch(B+f,{mode:"no-cors",cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"}).catch(function(){})};
  hit("contador/v.txt");
  if(dia!==hoy){hit("contador-u/u.txt");try{localStorage.setItem("vx_dia",hoy)}catch(e){}}
}catch(e){}})();
/*FIN CONTADOR*/
