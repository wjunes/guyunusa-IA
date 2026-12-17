# Fuentes y referencias del dominio deporte-institucional-reglamentacion-uy

## Metadatos del documento

- **ID documental:** FUENTES-91
- **Dominio:** deporte-institucional-reglamentacion-uy (BNC-UY)
- **Tipo de documento:** registro de fuentes del dominio (NO es un documento oficial ni una norma)
- **Fecha de consulta de todas las fuentes:** 2026-12-12
- **Contenido:** URLs realmente observadas durante el relevamiento, con tipo de fuente, estado de acceso y documentos del dominio que dependen de cada una
- **Documentos relacionados:** 00-guia-uso-y-metodologia.md (método de captura y límites), 02-registro-documental.md (IDs y estados)

## Aviso de uso

Solo se listan URLs que fueron observadas en las notas de relevamiento; no se agregan enlaces inferidos. Una URL "observada" puede no haberse abierto: el estado de acceso lo indica. Las fuentes secundarias (prensa, Wikipedia, espejos, blogs) son informativas y nunca fundan por sí solas el estado VIGENTE VERIFICADO. La columna "Depende" cita los archivos del dominio por su prefijo numérico (por ejemplo, "10" es 10-ofi-estatuto.md; "11 a 26" son las secciones del Reglamento General de OFI).

## Leyenda

- **Tipo:** oficial (emitida por el organismo titular o el boletín oficial de normas) o secundaria (prensa, Wikipedia, espejos o sitios de terceros).
- **Estado de acceso:**
  - ACCESIBLE: la herramienta de captura leyó el contenido.
  - ACCESIBLE, SIN TEXTO EXTRAÍBLE: la URL abre, pero el documento es una imagen, un PDF escaneado o una página sin texto.
  - CLIENT_ERROR: la herramienta devolvió error de cliente.
  - ROBOTS_DISALLOWED: el sitio impide la lectura automática por robots.txt; no se eludió.
  - OBSERVADA, NO ABIERTA: la URL fue hallada en una fuente o búsqueda y no se abrió.
  - FALLÓ: el acceso falló sin que conste el tipo de error.

## 1. OFI (organización del fútbol del Interior)

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Portal de reglamentos (índice) | https://docs.ofi.org.uy/reglamento/ | oficial | ACCESIBLE | 00, 02, 06, 10 a 29 |
| Estatuto | https://docs.ofi.org.uy/reglamento/estatuto/estatuto.html | oficial | ACCESIBLE | 10, 06, 01, 92 |
| Reglamento General, Secciones I a XVI (NN = 01 a 16) | https://docs.ofi.org.uy/reglamento/reglamento_general/reglamento_general_seccionNN.html | oficial | ACCESIBLE (cada sección) | 11 a 26, 06, 92 |
| Código de ética | https://docs.ofi.org.uy/reglamento/codigo_de_etica/codigo_de_etica.html | oficial | ACCESIBLE | 27, 06 |
| Fixture | https://docs.ofi.org.uy/reglamento/fixture/fixture.html | oficial | ACCESIBLE | 29 |
| Citas (claves de modificación) | https://docs.ofi.org.uy/reglamento/otros/citas.html | oficial | ACCESIBLE | 29, 06, 10 a 26 |
| Citas, fuente reStructuredText | https://docs.ofi.org.uy/reglamento/_sources/otros/citas.rst.txt | oficial | ACCESIBLE | 29 |
| Sección VII, fuente reStructuredText (completó el tramo truncado) | https://docs.ofi.org.uy/reglamento/_sources/reglamento_general/reglamento_general_seccion07.rst.txt | oficial | ACCESIBLE | 17 |
| Sección VII, fuente Markdown (prueba de formato) | https://docs.ofi.org.uy/reglamento/_sources/reglamento_general/reglamento_general_seccion07.md.txt | oficial | CLIENT_ERROR (no se reintentó) | ninguna |
| Anexo 2023 al libro (PDF) | https://docs.ofi.org.uy/reglamento/_downloads/d488fae0051233330a173eba214e3975/2023%20-%20Reglamento%20-%20Anexo%20al%20libro.pdf | oficial | ACCESIBLE | 28, 02 |
| Portada del portal de OFI (Confederaciones, Ligas, oficinas; informativa) | https://ofi.org.uy/ (https://www.ofi.org.uy/ redirige a https://ofi.org.uy/news/) | oficial, informativa | ACCESIBLE | 06, 00 |
| Página de una Liga (ejemplo; no se consultaron las de cada Liga) | https://ofi.org.uy/news/index.php/57959 | oficial, informativa | OBSERVADA, NO ABIERTA | 06 |

## 2. AUF

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Sitio de la AUF, raíz | https://www.auf.org.uy/ | oficial | ACCESIBLE según 05 (el inventario de la ronda 2 de clubes lista a auf.org.uy entre los dominios con error o bloqueo; discrepancia no resuelta) | 05, 02, 40 |
| Autoridades (informativa, incluye el reparto de 76 votos del Congreso) | https://www.auf.org.uy/autoridades/ | oficial, informativa | ACCESIBLE | 05, 06, 40, 02 |
| Primera División (listas de clubes) | https://www.auf.org.uy/uruguayo-1-division/ | oficial | CLIENT_ERROR | 40 |
| Estatutos | https://www.auf.org.uy/documentos/%7C%7C%7C79-/ | oficial | CLIENT_ERROR | 05, 02, 01 |
| Reglamentos | https://www.auf.org.uy/documentos/%7C%7C%7C71-/ | oficial | CLIENT_ERROR | 05, 02 |
| Memorias y Balances | https://www.auf.org.uy/memorias-y-balances115944/ | oficial | CLIENT_ERROR | 05, 02 |
| Otras rutas del sitio: /normativa/, /sobre-la-auf/, /reglamentos/, /documentos/ | https://www.auf.org.uy/normativa/ ; https://www.auf.org.uy/sobre-la-auf/ ; https://www.auf.org.uy/reglamentos/ ; https://www.auf.org.uy/documentos/ | oficial | CLIENT_ERROR | 05 |
| Reglamento del Campeonato 2025 de Primera "C" (sitio de la Liga Primera Amateur) | https://www.primeramateur.com/wp-content/uploads/2025/05/Reglamento_Campeonato_2025.pdf | oficial de la liga, no de la AUF | ACCESIBLE | 05, 02 |
| Convocatoria a la Asamblea del 30/11/2018 (espejo en un medio) | https://970universal.com/wp-content/uploads/2018/11/Convocatoria-Asamblea-General-30.11.18-Estatuto-AUF.pdf | secundaria | ACCESIBLE | 05, 02 |
| Nota 442 (Perfil) sobre la aprobación del Estatuto de 2018 | https://442.perfil.com/noticias/general/2018-12-01-656659-la-auf-renovo-el-estatuto-y-evito-la-desafiliacion.phtml | secundaria | ACCESIBLE | 05, 02 |
| Ficha de la AUF en la FIFA | https://inside.fifa.com/es/associations/URU/organisation | oficial (FIFA), informativa | ACCESIBLE | 05, 02 |
| Recomendaciones sobre el Estatuto (SND) | https://anterior.deporte.gub.uy/images/Recomendaciones_Estatuto.pdf | oficial | OBSERVADA, NO ABIERTA | 05, 02 |
| iusport, renuncias al porcentaje del veinte por ciento | https://iusport.com/upload/files/04_2026/4933_renuncias-al-porcentaje-del-veinte-por-ciento-en-el-futboll-uruguayo.pdf | secundaria | OBSERVADA, NO ABIERTA (no leído a texto) | 05, 02 |
| El Observador sobre el conflicto clubes-Mutual | https://www.elobservador.com.uy/nota/la-auf-interviene-en-el-conflicto-de-clubes-mutual-y-anuncia-medidas-ejecutivas-y-firmes-2023926143551/amp | secundaria | ACCESIBLE (solo prensa) | 05, 02 |

## 3. Marco legal nacional

Todas las URLs de IMPO y gub.uy se abrieron el 2026-12-12 salvo las marcadas.

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Constitución, art. 39 | https://www.impo.com.uy/bases/constitucion/1967-1967/39 | oficial | ACCESIBLE | 03, 01 |
| Constitución, art. 69 | https://www.impo.com.uy/bases/constitucion/1967-1967/69 | oficial | ACCESIBLE | 03, 01 |
| Decreto-Ley 14.996 | https://www.impo.com.uy/bases/decretos-ley/14996-1980 | oficial | ACCESIBLE | 03, 01 |
| Decreto-Ley 15.089 | https://www.impo.com.uy/bases/decretos-ley/15089-1980 | oficial | ACCESIBLE (la ruta /bases/decretos-leyes/ dio error de servidor y no se usa) | 03, 01, 40 |
| Ley 17.292 | https://www.impo.com.uy/bases/leyes/17292-2001 | oficial | ACCESIBLE (arts. 82 y 83 no leídos; URL de verificación /82 y /83) | 03, 40, 42, 92 |
| Decreto 223/001 | https://www.impo.com.uy/bases/decretos/223-2001 | oficial | ACCESIBLE | 03, 40, 42 |
| Ley 17.296, art. 427 | https://www.impo.com.uy/bases/leyes/17296-2001/427 | oficial | ACCESIBLE | 03, 01, 40 |
| Ley 17.951 | https://www.impo.com.uy/bases/leyes/17951-2006 | oficial | ACCESIBLE | 03, 50 |
| Ley 18.969 | https://www.impo.com.uy/bases/leyes/18969-2012 | oficial | ACCESIBLE | 03, 00 |
| Ley 20.531, art. 40 | https://www.impo.com.uy/bases/leyes/20531-2026/40 | oficial | ACCESIBLE | 03, 00 |
| Ley 20.531, art. 2 | https://www.impo.com.uy/bases/leyes/20531-2026/2 | oficial | ACCESIBLE | 03, 00 |
| Ley 18.833, art. 1 | https://www.impo.com.uy/bases/leyes/18833-2011/1 | oficial | ACCESIBLE | 03 |
| Ley 19.331 | https://www.impo.com.uy/bases/leyes/19331-2015 | oficial | ACCESIBLE | 03, 50 |
| Ley 19.534 | https://www.impo.com.uy/bases/leyes/19534-2017 | oficial | ACCESIBLE | 03, 50 |
| Decreto 268/017 | https://www.impo.com.uy/bases/decretos/268-2017 | oficial | ACCESIBLE | 03, 50 |
| Ley 19.828 | https://www.impo.com.uy/bases/leyes/19828-2019 | oficial | ACCESIBLE | 03, 40, 50, 92 |
| Ley 19.924, arts. 96 a 108 (se abrió /107, /96, /97 y /100) | https://www.impo.com.uy/bases/leyes/19924-2020/107 | oficial | ACCESIBLE | 03, 40 |
| Decreto 312/021 | https://www.impo.com.uy/bases/decretos/312-2021 | oficial | ACCESIBLE | 03, 40, 50 |
| Ley 20.212, art. 86 | https://www.impo.com.uy/bases/leyes/20212-2023/86 | oficial | OBSERVADA, NO ABIERTA | 03, 40 |
| Ley 18.381, art. 2 | https://www.impo.com.uy/bases/leyes/18381-2008/2 | oficial | ACCESIBLE | 03, 40 |
| Ley 19.484, art. 1 | https://www.impo.com.uy/bases/leyes/19484-2017/1 | oficial | ACCESIBLE | 03 |
| Decreto 353/23 | https://www.impo.com.uy/bases/decretos/353-2023 | oficial | OBSERVADA, NO ABIERTA | 03 |
| Resolución SND 166/020 (página) | https://www.gub.uy/secretaria-nacional-deporte/institucional/normativa/resolucion-n-166020-ejercicio-policia-administrativa-sobre-entidades | oficial | ACCESIBLE (página) | 03, 02 |
| Resolución SND 166/020 (PDF) | https://www.gub.uy/secretaria-nacional-deporte/sites/secretaria-nacional-deporte/files/2020-04/Resoluci%C3%B3n%20166.20.pdf | oficial | OBSERVADA, NO ABIERTA | 03, 02 |
| MEC, Asociaciones - personería | https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/asociaciones-fundaciones/asociaciones-personeria | oficial | ACCESIBLE | 03, 02, 40 |
| MEC, estatuto tipo (Res. 0683-023) | https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2023-05/Estatuto%20tipo%20Res%200683-023.pdf | oficial | OBSERVADA, NO ABIERTA | 03 |
| MEC, reforma de estatutos | https://www.gub.uy/ministerio-educacion-cultura/politicas-y-gestion/asociaciones-fundaciones/reforma-estatutos | oficial | ACCESIBLE | 42, 02, 40 |
| MEC, modelo de certificado notarial | https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2022-06/modelo%20certificado%20AC_1.pdf | oficial | OBSERVADA, NO ABIERTA | 02 |
| MEC, búsqueda de expedientes | https://expediente.mec.gub.uy/apps/FileCenter/ConsultaWeb2.nsf | oficial | OBSERVADA, NO ABIERTA | 03, 40, 42, 92 |
| Trámite: certificados de vigencia de asociaciones civiles y fundaciones | https://www.gub.uy/tramites/certificados-vigencia-asociaciones-civiles-fundaciones | oficial | ACCESIBLE | 03, 40, 92 |
| Portal DGR, solicitudes remotas | https://portal.dgr.gub.uy/index.php/servicios1/solicitudes/solicitudes-remotas | oficial | OBSERVADA, NO ABIERTA (requiere usuario) | 03 |
| Modelo de estatuto SAD (Auditoría Interna de la Nación) | https://www.gub.uy/tramites/sites/catalogo-tramites/files/2023-09/Estatuto%20SAD.pdf | oficial | ACCESIBLE | 03, 42, 40 |
| MEC, listado histórico "Personerías jurídicas" | https://www.gub.uy/ministerio-educacion-cultura/sites/ministerio-educacion-cultura/files/2026-01/Personer%C3%ADas%20jur%C3%ADdicas.pdf | oficial | ACCESIBLE | 42, 03, 02 |
| Normas verificadas como NO deportivas (Ley 19.315, 10.419, 13.426, 18.213, 19.980, 17.163) | https://www.impo.com.uy/bases/leyes/19315-2015 ; https://www.impo.com.uy/bases/leyes/10419-1943 ; https://www.impo.com.uy/bases/leyes/13426-1965 ; https://www.impo.com.uy/bases/leyes/18213-2007/1 ; https://www.impo.com.uy/bases/leyes/19980-2021/1 ; https://www.impo.com.uy/bases/leyes/17163-1999 | oficial | ACCESIBLE | 03, 02, 50 |

## 4. FIFA y CONMEBOL

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Estatutos FIFA, edición mayo 2024 | https://digitalhub.fifa.com/m/16d1f7349fa19ade/original/FIFA-Statutes-2024.pdf | oficial | ACCESIBLE | 04, 01, 02 |
| Noticia FIFA sobre el nuevo marco de traspasos (EN) | https://inside.fifa.com/transfer-system/news/bureau-council-new-regulatory-framework-global-football-transfer-system-2027 | oficial | ACCESIBLE | 04, 02 |
| Noticia FIFA sobre el nuevo marco de traspasos (ES) | https://inside.fifa.com/es/news/bureau-consejo-nuevo-marco-reglamentario-sistema-traspasos-futbol-mundial | oficial | ACCESIBLE | 04, 02 |
| Reglamento sobre el Estatuto y la Transferencia, edición enero 2020 | https://digitalhub.fifa.com/m/55f32ada995e556f/original/fhtgqpmkbpe3bvgoej4u-pdf.pdf | oficial | ACCESIBLE | 04, 02 |
| Código Disciplinario FIFA (fuente secundaria Football-Legal) | https://football-legal.com/content/fifa-disciplinary-code-ed-september-2025 | secundaria | ACCESIBLE | 04, 02 |
| Código de Ética FIFA 2023 | digitalhub.fifa.com/m/4f048486c1f7293c/original/FIFA-Code-of-Ethics-2023.pdf | oficial | ROBOTS_DISALLOWED | 04, 02 |
| Noticia FIFA sobre nuevas ediciones del Código Disciplinario y de Ética | https://inside.fifa.com/news/new-editions-of-fifa-disciplinary-code-and-code-of-ethics | oficial | OBSERVADA, NO ABIERTA | 04, 02 |
| Reglamento de Agentes (FFAR), espejo RFEF | https://rfef.es/sites/default/files/2026-02/FIFA_Football_Agent_Regulations_JAN_2025_ES.pdf | secundaria | OBSERVADA, NO ABIERTA | 04, 02 |
| Reglamento de Agentes en digitalhub (ruta 1e7b741fa0fae779) | digitalhub.fifa.com/m/1e7b741fa0fae779/ (ruta parcial observada en el inventario) | oficial | ROBOTS_DISALLOWED | 04 |
| FIFA Legal Handbook 2026 | https://digitalhub.fifa.com/asset/5c0e740b-0810-4349-a7ba-256b16bda300/FIFA-Legal-Handbook-2026.pdf | oficial | ROBOTS_DISALLOWED | 04, 02 |
| FIFA Legal Handbook 2025 | https://digitalhub.fifa.com/m/1599e9e395e6695/original/FIFA-Legal-Handbook-2025_ES.pdf | oficial | OBSERVADA, NO ABIERTA | 04, 02 |
| Noticias FIFA sobre los Legal Handbook | https://inside.fifa.com/legal/news/published-2026-edition-legal-handbook ; https://inside.fifa.com/es/legal/news/fifa-publica-edicion-2025-manual-juridico | oficial | ACCESIBLE (noticias) | 04, 02 |
| Congreso FIFA 2025 | https://inside.fifa.com/organisation/congress/fifa-congress-2025 | oficial | ACCESIBLE | 04, 02 |
| Circular FIFA 1947 (espejo no oficial) | https://www.sennferrero.com/wp-content/uploads/2025/10/Circular-1947.pdf | secundaria | ACCESIBLE (no se registra como documento FIFA) | 04, 02 |
| Portal legal de la FIFA (listado dinámico) | legal.fifa.com/es/legal/documents y /archive | oficial | ACCESIBLE, SIN TEXTO EXTRAÍBLE (solo texto introductorio) | 04 |
| Sitio de CONMEBOL | https://www.conmebol.com/ | oficial | CLIENT_ERROR | 04, 02 |
| Estatutos CONMEBOL 2020 | https://www.conmebol.com/wp-content/uploads/documents/Estatutos-Conmebol-2020-esp.pdf | oficial | ACCESIBLE | 04, 01, 02 |
| Estándar de calidad del sistema de licencias de clubes | https://www.conmebol.com/wp-content/uploads/documents/edicion-standar-de-calidad.pdf | oficial | ACCESIBLE | 04, 02 |
| Manual de Clubes Libertadores 2026 | https://cdn.conmebol.com/wp-content/uploads/2025/12/CL-2026-Manual-de-Clubes-ESP-Jun.pdf | oficial | ACCESIBLE (solo portada) | 04, 02 |
| Código Disciplinario CONMEBOL 2021 | https://www.conmebol.com/wp-content/uploads/documents/codigo-disciplinario-conmebol-2021.pdf | oficial | ACCESIBLE (solo portada) | 04, 02 |
| Código de Ética CONMEBOL 2020 | https://cdn.conmebol.com/wp-content/uploads/2022/06/Codigo-de-Etica-2020.pdf | oficial | ACCESIBLE | 04, 02 |

## 5. Divisiones 2026 (fuentes secundarias)

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Montevideo Portal, altas y bajas de los 16 equipos de Primera 2026 | https://www.montevideo.com.uy/Deportes/Campeonato-Uruguayo-2026-las-altas-y-bajas-de-los-16-equipos-que-jugaran-en-Primera-uc946595 | secundaria | ACCESIBLE | 40, 02 |
| Wikipedia, 2026 Liga AUF Uruguaya | https://en.wikipedia.org/wiki/2026_Liga_AUF_Uruguaya | secundaria | ACCESIBLE | 40, 02 |
| Wikipedia, 2026 Uruguayan Segunda División | https://en.wikipedia.org/wiki/2026_Uruguayan_Segunda_Divisi%C3%B3n_season | secundaria | ACCESIBLE | 40, 02 |
| Wikipedia, Peñarol (infobox con el dominio peñarol.org) | https://en.wikipedia.org/wiki/Pe%C3%B1arol | secundaria | ACCESIBLE | 42, 02 |

## 6. Clubes

| Fuente | URL | Tipo | Estado de acceso | Depende |
|---|---|---|---|---|
| Nacional, estatutos (PDF) | https://cndef.nyc3.cdn.digitaloceanspaces.com/files/page-file/ESTATUTOS%20DEL%20CNF.pdf | oficial | ACCESIBLE | 41, 42, 02, 92 |
| Nacional, estatutos para elecciones 2024 (PDF) | https://cndef.nyc3.cdn.digitaloceanspaces.com/files/page-file/ESTATUTOS%20DEL%20CNF%20-%20ELECCIONES%202024.pdf | oficial | ACCESIBLE, SIN TEXTO EXTRAÍBLE | 41, 42, 02, 92 |
| Nacional, listado de estatutos | https://nacional.uy/club/institucional/estatutos | oficial | ACCESIBLE | 41, 42 |
| Nacional, directivos | https://nacional.uy/club/institucional/directivos | oficial, informativa | ACCESIBLE | 42, 02 |
| Nacional, contactos | https://nacional.uy/contactos | oficial | ACCESIBLE | 42, 92 |
| Nacional, sitio de la asamblea del 24/10/2026 | https://asambleagpc.nacional.uy/ | oficial, informativa | ACCESIBLE (no extraído) | 42, 02 |
| Peñarol (dominios penarol.uy, penarol.com.uy) | penarol.uy ; penarol.com.uy | oficial no verificada | ROBOTS_DISALLOWED | 42, 02, 92 |
| Peñarol (IDN, punycode de peñarol.org) | https://xn--pearol-9za.org | oficial no verificada | ROBOTS_DISALLOWED | 42, 02 |
| Peñarol, resolución MEF sobre proyecto deportivo (Ley 18.833) | https://medios.presidencia.gub.uy/legal/2026/resoluciones/06/mef_356_279.pdf | oficial | OBSERVADA, NO ABIERTA | 42, 02 |
| Peñarol, declaración de monumento histórico | https://www.impo.com.uy/bases/resoluciones/871-2000 | oficial | OBSERVADA, NO ABIERTA | 42, 02 |
| Defensor Sporting, sitio | https://defensorsporting.com.uy | oficial | ACCESIBLE (metadatos con spam; cautela) | 42, 02, 92 |
| Defensor Sporting, estatutos (PDF de 2017) | https://defensorsporting.com.uy/wp-content/uploads/2017/05/estatutos.pdf | oficial | ACCESIBLE, SIN TEXTO EXTRAÍBLE | 42, 02, 92 |
| Defensor Sporting, emblemas (enlaza el PDF) | https://defensorsporting.com.uy/institucion/emblemas/ | oficial | ACCESIBLE | 42 |
| Defensor Sporting, actas de Comisión Directiva | https://defensorsporting.com.uy/actas-de-comision-directiva/ | oficial | OBSERVADA, NO ABIERTA | 42, 02 |
| Defensor Sporting, autoridades 2025-27 | https://defensorsporting.com.uy/institucion/autoridades-del-periodo-2025-27/ | oficial | OBSERVADA, NO ABIERTA | 42, 02 |
| Danubio, el club | https://www.danubio.uy/el-club (también https://danubio.uy/el-club) | oficial | ACCESIBLE (el botón de estatutos no expone el enlace) | 42, 02, 92 |
| Danubio, registro de socios | https://danubio.uy/registro-socios | oficial | ACCESIBLE | 42 |
| Danubio, sitio antiguo (página "Estatutos") | http://www.danubio.org.uy/uc_35_1.html | oficial | ROBOTS_DISALLOWED | 42, 02 |
| Danubio, resolución MEF 2026 (fideicomiso formativas) | https://medios.presidencia.gub.uy/legal/2026/resoluciones/02/mef_262_239.pdf | oficial | OBSERVADA, NO ABIERTA | 42, 02, 40 |
| Liverpool, sitio indicado por Wikipedia | https://www.liverpoolfc.com.uy | oficial no verificada | ACCESIBLE, SIN TEXTO EXTRAÍBLE | 42, 02 |
| Liverpool, URL de prueba | https://www.liverpool.com.uy | no confirmada | ROBOTS_DISALLOWED | 42, 02 |
| Cerro, sitio indicado por Wikipedia | https://www.cacerro.com | oficial no verificada | ROBOTS_DISALLOWED | 42, 02 |
| Cerro, URL de prueba | https://www.cerro.uy | no confirmada | ROBOTS_DISALLOWED | 42, 02 |
| Cerro, redes citadas por Wikipedia | https://www.facebook.com/clubatleticocerroof ; https://x.com/cacerro_oficial | secundaria | OBSERVADA, NO ABIERTA | 42 |
| Wanderers, información general | https://www.mwfc.com.uy/informacion-general | oficial | ACCESIBLE | 42, 02, 40 |
| Wanderers, convocatoria a la AGE del 10/12/2026 | https://www.mwfc.com.uy/news/view-news/425 | oficial | ACCESIBLE, SIN TEXTO EXTRAÍBLE (imagen) | 42, 02 |
| Wanderers, PDF de lineamientos sobre televisación | https://mwfc.com.uy/files/tmp/xke3ey6pxbqg0sy2j7dv.pdf | oficial (ruta temporal) | ACCESIBLE | 42, 02 |
| Wanderers, términos y condiciones | https://www.mwfc.com.uy/files/terminos.pdf | oficial | ACCESIBLE (fuera de alcance normativo) | 42, 02 |
| Racing, sitio | https://racingclub.com.uy/ | oficial | ACCESIBLE | 42, 02, 40 |
| Boston River, sitio | https://bostonriveroficial.uy/ | oficial | ACCESIBLE | 42, 02, 40 |
| Boston River, "Hacete socio" | https://bostonriveroficial.uy/hacete-socio.html | oficial | OBSERVADA, NO ABIERTA | 42, 02 |
| Boston River, Resolución MEF 651 (2022) | https://medios.presidencia.gub.uy/legal/2022/resoluciones/04/mef_651.pdf | oficial | ACCESIBLE | 42, 02, 40, 03 |
| Montevideo City Torque, sitio | https://montevideocitytorque.com | oficial no confirmada | FALLÓ | 42, 02 |
| Montevideo City Torque, Resolución MEF 2025 (asunto 0027) | https://medios.presidencia.gub.uy/legal/2025/resoluciones/04/mef_30_27.pdf | oficial | ACCESIBLE | 42, 02, 40, 03 |
| Montevideo City Torque, Resolución S/N/026 (página) | https://www.gub.uy/presidencia/institucional/normativa/resolucion-sn026-exoneracion-impuestos-terenti-sad-importacion-para | oficial | ACCESIBLE (el PDF mef_280 no se leyó) | 42, 02, 40 |
| Plaza Colonia, sitio | https://www.plazacolonia.org | oficial no confirmada | ROBOTS_DISALLOWED | 42, 02 |
| Plaza Colonia, Resolución MEF 1245 (2024) | https://medios.presidencia.gub.uy/legal/2024/resoluciones/01/mef_1245.pdf | oficial | ACCESIBLE | 42, 02, 40, 03 |
| Cerro Largo, dominio que figura en Wikipedia | https://cerrolargofc.com | no oficial vigente | ACCESIBLE, pero redirige a un sitio de apuestas ajeno al club; no usar | 42, 02 |
| Rampla Juniors, El Observador (13/01/2025) | https://www.elobservador.com.uy/futbol/rampla-juniors-inicia-una-nueva-era-como-sociedad-anonima-deportiva-foster-gillett-al-frente-n5979377 | secundaria | ACCESIBLE | 42, 02, 40 |
| Rampla Juniors, El Observador (04/11/2025) | https://www.elobservador.com.uy/futbol/los-socios-rampla-juniors-votaron-rescindir-su-vinculo-la-sad-foster-gillett-y-declararon-persona-no-grata-gaston-tealdi-n6023333 | secundaria | ACCESIBLE | 42, 02, 40 |
| Juventud de Las Piedras, resolución de 2000 (IMPO) | https://impo.com.uy/bases/resoluciones/SN00011011-2000/1 | oficial | ACCESIBLE | 42, 02, 40 |

## 7. Observaciones sobre las fuentes

- Estado de las fuentes secundarias de prensa sobre Nacional (reforma de tres artículos aprobada el 07/07/2026, según El Observador del 08/07/2026) y sobre otra asamblea posible el 14/12/2026: se obtuvieron por búsqueda, sin URL abierta registrada en las notas; por eso no figuran en las tablas y no se citan como fuente verificada.
- Las resoluciones del Poder Ejecutivo se alojan en medios.presidencia.gub.uy y se consideran fuente oficial.
- El inventario de la ronda 2 de clubes y el del lote 1 difieren en el estado de auf.org.uy; el archivo 05 prevalece para la raíz y la página de autoridades, que sí cargaron.
- No se conservan copias locales de los PDF originales; ver los límites en 00-guia-uso-y-metodologia.md (sección 9).

## Palabras clave

fuentes y referencias, URL observadas, fecha de consulta 2026-12-12, fuente oficial, fuente secundaria, estado de acceso, CLIENT_ERROR, ROBOTS_DISALLOWED, IMPO, docs.ofi.org.uy, AUF, FIFA, CONMEBOL, gub.uy, MEC, medios.presidencia.gub.uy, sitios de clubes, Wikipedia, El Observador, Montevideo Portal, dependencias documentales
