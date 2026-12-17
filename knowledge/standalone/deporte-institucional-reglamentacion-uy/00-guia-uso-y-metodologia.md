# Guía de uso y metodología del dominio deporte-institucional-reglamentacion-uy

## Metadatos del documento

- **ID documental:** GUIA-00-DEPORTE-INSTITUCIONAL
- **Dominio:** deporte-institucional-reglamentacion-uy (Biblioteca Normativa y de Conocimiento de Uruguay, BNC-UY)
- **Tipo de documento:** guía metodológica del dominio (NO es un documento oficial ni una norma)
- **Fecha de referencia:** 2026-12-12
- **Alcance:** estatutos, reglamentos y marco legal del deporte institucional uruguayo, con foco en el fútbol (OFI, AUF, FIFA, CONMEBOL, clubes y normativa estatal)

## Aviso de uso

Esta guía y las síntesis del dominio (archivos 00, 01 y 06) son elaboraciones de Guyunusa para orientar la consulta. No son documentos oficiales de ninguna institución. Los archivos de texto de las instituciones transcriben el texto extraído del documento oficial; no lo sustituyen: para citar o verificar siempre debe usarse la URL oficial indicada en el archivo.

## 1. Qué es el dominio

El dominio reúne, en texto indexable, estatutos, reglamentos, códigos y normas estatales que regulan la organización institucional del deporte en Uruguay. Está optimizado para recuperación con RAG combinando búsqueda léxica (BM25) y embeddings: cada archivo tiene un título explícito, metadatos en lenguaje natural, texto normativo con numeración de artículos y palabras clave finales.

Cubre:

- **OFI (Organización del Fútbol del Interior):** Estatuto, Reglamento General (Secciones I a XVI), Código de Ética, Anexo 2023 de modificaciones, Fixture y Citas (archivos 10 a 29).
- **Club Nacional de Football:** Estatutos (archivo 41).
- **Marco legal estatal, FIFA, CONMEBOL y AUF:** registros e inventarios con su estado documental (ver sección 8).
- **Síntesis analíticas:** jerarquía normativa (archivo 01) y estructura institucional de OFI (archivo 06).

Fecha de referencia de la captura: 2026-12-12. Toda afirmación de vigencia se refiere a esa fecha.

## 2. Cómo usar el dominio

1. **Identificar la institución y el documento.** Ubicar el archivo por institución (OFI, AUF, FIFA, CONMEBOL, club, Estado) y por tipo de documento (estatuto, reglamento general, sección, código, ley, decreto).
2. **Verificar el estado de vigencia** en los metadatos del archivo antes de responder (sección 3).
3. **Citar el artículo exacto** con su número, inciso y, cuando existan, las marcas de modificación del portal (por ejemplo "Estatuto OFI art. 42 inc. 28 [CO74] [CE20250625]").
4. **Usar las síntesis (00, 01, 06) como mapa**, no como fuente final: sus afirmaciones remiten a artículos; la verificación final se hace en el archivo del texto normativo.
5. **Buscar por tres claves:** el número de artículo ("Art. 42"), la institución ("OFI", "AUF") y el tema ("pases Interior-Capital", "Código de Penas"). Cada archivo termina con una sección "Palabras clave".
6. **Tratar las referencias cruzadas con cuidado.** La numeración del Régimen AUF-OFI (arts. 1 a 23, dentro de la Sección XII del Reglamento General de OFI) es propia y no continúa la numeración 1 a 475 del Reglamento General. Los artículos 14 a 61 de la Sección II y los artículos 1 a 63 del Estatuto de OFI usan numeraciones distintas aunque coincidan en el número.

### Identificaciones normativas corregidas

Resultado del relevamiento en IMPO (consulta 2026-12-12), útil para evitar confusiones:

- La Ley 19.315 es la Ley Orgánica Policial; no es un estatuto deportivo.
- La Ley 19.828 es el "Régimen de fomento y protección del sistema deportivo"; no regula sociedades anónimas deportivas ni seguridad en espectáculos.
- Las sociedades anónimas deportivas (SAD) se regulan en la Ley 17.292, arts. 66 a 83 (Sección XII), con reformas de las Leyes 19.924 y 20.212.
- La Ley 19.331 crea la Secretaría Nacional del Deporte; no es una reforma fiscal.
- No se localizó una ley nacional del "Estatuto del Futbolista Profesional"; las fuentes secundarias lo describen como convenio colectivo (DOCUMENTO NO LOCALIZADO como norma estatal).

## 3. Estados documentales

Todo documento del dominio lleva uno, y solo uno, de estos seis estados de vigencia:

| Estado | Criterio de uso |
|---|---|
| VIGENTE VERIFICADO | El texto se publica como normativa corriente en la fuente oficial y no se observan marcas de modificación posteriores ni notas de derogación (por ejemplo, IMPO "Documento Actualizado" sin notas). Se verificó en la fecha de consulta. |
| VIGENTE CON MODIFICACIONES | El texto rige, pero la fuente informa artículos modificados, agregados o derogados por normas o congresos posteriores, o hay una modificación aprobada con vigencia futura. Se conservan las marcas de modificación. |
| HISTÓRICO | Documento correspondiente a un período o edición concluidos (por ejemplo, el Reglamento del Campeonato 2025 de Primera "C" de AUF o la edición de enero de 2020 del Reglamento FIFA de Estatuto y Transferencia). Sirve como antecedente, no como norma aplicable. |
| DEROGADO O SUSTITUIDO | Una norma posterior lo deroga o lo sustituye. Si la derogación tiene vigencia diferida se indica la fecha: la Ley 18.969 (antidopaje) es derogada por la Ley 20.531 art. 40, que rige desde el 01/01/2027. |
| VIGENCIA NO CONFIRMADA | Se leyó el texto, pero no se pudo comprobar si es la edición vigente (por ejemplo, Estatutos FIFA edición mayo 2024 y Estatutos CONMEBOL edición 2020). No debe presentarse como vigente. |
| DOCUMENTO NO LOCALIZADO | El documento existe o se lo cita, pero no se obtuvo su texto (por ejemplo, el Estatuto AUF vigente). Solo se informa dónde se lo menciona y por qué vía solicitarlo. |

Observaciones:

- La captura de clubes usa además marcas auxiliares de trabajo (HALLADO-EXTRAÍDO, HALLADO-NO ACCESIBLE, NO LOCALIZADO). No son estados de vigencia.
- Un documento "VIGENTE VERIFICADO" no tiene fecha de aprobación si la fuente no la informa. El campo de metadatos dirá "NO CONSTA".
- Un artículo con marca [CO..] o [CE..] fue modificado por el congreso indicado; el documento que lo contiene conserva el estado de su conjunto.

## 4. Esquema de metadatos

Cada archivo de texto normativo comienza con un bloque "Metadatos del documento" y un "Aviso de uso". Campos:

| Campo | Contenido |
|---|---|
| ID documental | Identificador único del documento en el dominio |
| Institución | Entidad emisora o titular del documento |
| Tipo de organización | Naturaleza jurídica o rol de la institución |
| Disciplina deportiva | Disciplina que regula el documento |
| Título oficial | Título tal como figura en la fuente |
| Organismo emisor | Órgano que aprueba el documento |
| Fecha de aprobación | Fecha de aprobación o "NO CONSTA" |
| Fecha de publicación / actualización | Fecha publicada por la fuente, con circular o resolución cuando existan |
| Versión | Edición o texto consolidado |
| Estado de vigencia | Uno de los seis estados de la sección 3 |
| Evidencia de vigencia | Qué se observó para asignar el estado |
| Ámbito de aplicación | A quiénes y dónde aplica |
| URL de acceso (fuente original) | Dirección oficial observada; vacía si no existe o no fue observada |
| Fecha de consulta | Fecha en que se leyó la fuente (2026-12-12 en esta captura) |
| Método de captura | Herramienta y tratamiento del texto |
| Documentos relacionados | Archivos del dominio vinculados |
| Observaciones y limitaciones | Truncamientos, divergencias, tramos complementados |

Algunos archivos usan campos adicionales, como tipo de documento (NORMATIVO o INFORMATIVO) y categoría competitiva. Después de los metadatos sigue "Texto normativo extraído", con títulos de nivel `##` para capítulos o secciones y `###` para artículos, y al final una sección "Palabras clave".

## 5. Reglas de respuesta

Toda respuesta basada en este dominio debe cumplir:

1. **Identificar la institución y el documento** que respalda la afirmación.
2. **Indicar el estado de vigencia** con la fórmula exacta de los seis estados y la fecha de consulta.
3. **Citar el artículo** (número, inciso y marca de modificación si la hay).
4. **Explicar en lenguaje claro** el contenido del artículo, sin alterar su alcance.
5. **Separar el texto normativo de la interpretación.** Lo que dice la norma se presenta con su cita; lo que se infiere se rotula "Interpretación".
6. **Mostrar la fuente y la URL oficial solo si existe y fue observada.** Si el archivo no trae URL observada, se informa "URL oficial no observada" y se indica la vía de solicitud consignada.
7. **Informar la fecha de consulta** (2026-12-12) y advertir que la norma puede haber cambiado después.
8. **Nunca inventar enlaces, números de artículo, fechas ni circulares.** Si el dato no está en el dominio, se responde que no está verificado.
9. **No presentar resúmenes de Guyunusa como documentos oficiales.** Los archivos 00, 01 y 06, y las notas de relevamiento, son síntesis del dominio.
10. **Marcar lo que no pudo verificarse** ("NO VERIFICADO") y no completarlo con conocimiento general.
11. **No asumir jerarquía lineal** entre normas estatales, FIFA, CONMEBOL, AUF, OFI y clubes: usar el archivo 01 y sus tablas verificadas.
12. **Distinguir fuentes secundarias.** La prensa y las páginas institucionales se identifican como informativas y no sustituyen la norma.

Modelo de cita: "Estatuto de OFI, art. 63 (VIGENTE CON MODIFICACIONES, consulta 2026-12-12): la reforma del Estatuto se resuelve por dos tercios de los votos presentes en el Congreso. Fuente: https://docs.ofi.org.uy/reglamento/estatuto/estatuto.html."

## 6. Acceso público, descarga y reproducción

Son tres condiciones distintas, que se registran por separado:

- **Acceso público:** el documento puede leerse en línea sin credenciales en el sitio oficial. Ejemplos: Estatuto y Reglamento General de OFI en https://docs.ofi.org.uy/reglamento/; leyes y decretos en IMPO (https://www.impo.com.uy/).
- **Descarga:** existe un archivo descargable (por ejemplo, PDF) en una URL observada. Ejemplos: Anexo 2023 de OFI (PDF), Estatutos FIFA edición mayo 2024 (PDF), Estatutos CONMEBOL 2020 (PDF), Estatutos del Club Nacional de Football (PDF). Que un PDF figure como descargable en el sitio no implica que la herramienta de captura pudo abrirlo: algunos PDF de FIFA (por ejemplo, el Legal Handbook 2026 y el Código de Ética 2023) devolvieron ROBOTS_DISALLOWED y no se leyeron.
- **Reproducción:** el dominio guarda una transcripción de texto, extraída para indexación y consulta, con la URL de origen. No se verificaron las licencias o condiciones de reproducción de cada fuente (NO VERIFICADO). La transcripción no reemplaza al original, y su existencia en el dominio no autoriza a presentarla como texto oficial.

Reglas derivadas: no afirmar que un documento es "descargable" si no se observó la URL; no afirmar que es "público" si solo se conoce su existencia por prensa; no ofrecer enlaces de descarga que no consten en los metadatos.

## 7. Método de captura

- **Herramientas:** solo lectura web (web_fetch) y búsqueda web; sin descarga de archivos originales ni scripts de extracción. Los dominios que devolvieron ROBOTS_DISALLOWED no se eludieron.
- **Fuentes oficiales primarias:** sitios de OFI (docs.ofi.org.uy), IMPO, FIFA (digitalhub.fifa.com), CONMEBOL (PDF públicos), sitio del Club Nacional de Football.
- **Tratamiento del texto:** se conservaron títulos, numeración de artículos e incisos y marcas de modificación; se eliminaron los vínculos-ancla del sitio y el menú de navegación; los hipervínculos internos pasaron a texto.
- **Verificación:** las síntesis se redactaron con artículos leídos en el texto extraído; las discrepancias entre resúmenes de trabajo y textos de artículos se resolvieron a favor del texto del artículo.
- **Fuentes informativas:** prensa y páginas institucionales (por ejemplo, la página "Autoridades" de la AUF) se usan solo como pista y se rotulan como tales.

## 8. Mapa de archivos del dominio

### 8.1 Esquema de numeración

| Rango | Contenido |
|---|---|
| 00 a 06 | Guías, síntesis y registros del dominio (00 guía, 01 jerarquía, 02 registro documental, 03 marco legal nacional, 04 FIFA/CONMEBOL, 05 AUF, 06 estructura de OFI) |
| 10 a 29 | OFI: Estatuto, Reglamento General, Código de Ética, Anexo, Fixture y Citas |
| 30 a 39 | AUF, FIFA, CONMEBOL y marco legal nacional (documentos mencionados en los registros 03 a 05) |
| 40 a 49 | Clubes |
| 50 a 59 | Otras disciplinas distintas del fútbol (50 = arquitectura extensible; subrangos por disciplina, p. ej. 51 básquetbol, 52 rugby) |
| 60 en adelante | Disciplinas adicionales cuando se agoten los subrangos (p. ej. automovilismo) |
| 90 a 92 | Glosario, fuentes y preguntas frecuentes |

### 8.2 Archivos presentes en el directorio al 2026-12-12

| Archivo | Contenido | Estado de vigencia |
|---|---|---|
| 00-guia-uso-y-metodologia.md | Esta guía | No aplica (guía) |
| 01-jerarquia-normativa-y-ambitos.md | Síntesis de relaciones normativas verificadas | No aplica (síntesis) |
| 06-ofi-estructura-institucional.md | Síntesis de la estructura orgánica de OFI | No aplica (síntesis) |
| 10-ofi-estatuto.md | Estatuto de OFI, arts. 1 a 63 y disposiciones transitorias | VIGENTE CON MODIFICACIONES |
| 11-ofi-rg-seccion-01-actos-electorales.md | RG Sección I, actos electorales, arts. 1 a 13 | VIGENTE VERIFICADO |
| 12-ofi-rg-seccion-02-congresos.md | RG Sección II, congresos, arts. 14 a 61 | VIGENTE VERIFICADO |
| 13-ofi-rg-seccion-03-consejo-ejecutivo.md | RG Sección III, Consejo Ejecutivo, arts. 62 a 75 | VIGENTE CON MODIFICACIONES |
| 14-ofi-rg-seccion-04-ligas-clubes-sectores.md | RG Sección IV, Ligas, Clubes, Sectores y Confederaciones, arts. 76 a 102 | VIGENTE CON MODIFICACIONES |
| 15-ofi-rg-seccion-05-consejos-tecnicos.md | RG Sección V, Consejos Técnicos, art. 103 | VIGENTE VERIFICADO |
| 16-ofi-rg-seccion-06-sector-entrenadores.md | RG Sección VI, Consejo Técnico Entrenadores, arts. 104 a 110 | VIGENTE CON MODIFICACIONES |
| 17-ofi-rg-seccion-07-sector-arbitros-p1.md y 17-ofi-rg-seccion-07-sector-arbitros-p2.md | RG Sección VII, Consejo Técnico Árbitros, arts. 111 a 265 (dos partes) | VIGENTE CON MODIFICACIONES |
| 18-ofi-rg-seccion-08-codigo-de-penas.md | RG Sección VIII, Código de Penas, arts. 266 a 330 | VIGENTE CON MODIFICACIONES |
| 19-ofi-rg-seccion-09-codigo-de-procedimiento.md | RG Sección IX, Código de Procedimiento, arts. 331 a 390 | VIGENTE CON MODIFICACIONES |
| 20-ofi-rg-seccion-10-estatuto-y-transferencia-jugadores.md | RG Sección X, estatuto y transferencia de jugadores, arts. 391 a 411 | VIGENTE CON MODIFICACIONES |
| 21-ofi-rg-seccion-11-sistema-comet.md | RG Sección XI, sistema COMET, arts. 412 a 421 | VIGENTE CON MODIFICACIONES |
| 22-ofi-rg-seccion-12-pases-interior-capital.md | RG Sección XII, art. 422 y Régimen AUF-OFI (arts. 1 a 23) | Régimen AUF-OFI (2011): VIGENCIA NO CONFIRMADA; art. 422: VIGENTE VERIFICADO según el sitio de OFI |
| 23-ofi-rg-seccion-13-campeonatos.md | RG Sección XIII, campeonatos, arts. 423 a 461 | VIGENTE CON MODIFICACIONES |
| 24-ofi-rg-seccion-14-relaciones-otras-organizaciones.md | RG Sección XIV, relaciones con AUF y ONFI, arts. 462 a 470 | VIGENTE VERIFICADO |
| 25-ofi-rg-seccion-15-futbol-sala-y-playa.md | RG Sección XV, fútbol sala y playa, arts. 471 a 475 | VIGENTE CON MODIFICACIONES |
| 26-ofi-rg-seccion-16-disposiciones-varias.md | RG Sección XVI, disposiciones varias y régimen transitorio de entrenadores | VIGENTE CON MODIFICACIONES |
| 27-ofi-codigo-de-etica.md | Código de Ética de OFI | VIGENTE CON MODIFICACIONES |
| 28-ofi-anexo-2023-modificaciones.md | Anexo 2023 al libro de Estatuto y Reglamentos (documento de cambios) | VIGENTE CON MODIFICACIONES |
| 29-ofi-fixture-y-citas.md | Fixture de partidos y leyenda de citas del portal | VIGENTE VERIFICADO |
| 41-nacional-estatuto.md | Estatutos del Club Nacional de Football | VIGENTE CON MODIFICACIONES |

Además de los archivos de la tabla, el dominio contiene: 02-registro-documental.md, 03-marco-legal-nacional-deporte.md, 04-fifa-conmebol-normativa-internacional.md, 05-auf-estructura-y-documentos.md, 40-clubes-divisiones-2026-y-formas-juridicas.md, 42-clubes-registro-documental-por-club.md, 50-otras-disciplinas-arquitectura-extensible.md, 90-glosario-reglamentacion-deportiva.md, 91-fuentes-referencias.md, 92-faq-consultas-tipo.md, README.md y deporte-institucional-reglamentacion-uy.json. Los rangos 30 a 39 están reservados para documentos de AUF, FIFA, CONMEBOL y marco legal cuyo texto sea incorporado en el futuro; hoy esos documentos solo están descritos en los registros 02 a 05.

### 8.3 Estados de la normativa relevada fuera de OFI (resumen)

| Documento | Estado |
|---|---|
| Constitución arts. 39 y 69; Decreto-Ley 14.996; Ley 17.296 art. 427; Ley 19.924 arts. 96, 97, 100, 107 y 108 | VIGENTE VERIFICADO |
| Decreto-Ley 15.089; Ley 17.292 arts. 66 a 83; Ley 17.951; Ley 19.534; Ley 19.828; Decreto 268/017; Decreto 312/021 | VIGENTE CON MODIFICACIONES |
| Decreto 223/001 (registro de clubes y SAD) | VIGENTE VERIFICADO (con denominaciones desactualizadas) |
| Ley 18.969 (antidopaje) | DEROGADO O SUSTITUIDO (Ley 20.531 art. 40, desde 01/01/2027) |
| Resolución SND 166/020 | DOCUMENTO NO LOCALIZADO (PDF no abierto) |
| Estatutos FIFA edición mayo 2024; Estatutos CONMEBOL edición 2020 | VIGENCIA NO CONFIRMADA |
| Reglamento FIFA de Estatuto y Transferencia (nueva versión desde 01/01/2027) | VIGENTE CON MODIFICACIONES (texto no obtenido) |
| Edición enero 2020 del Reglamento FIFA de Estatuto y Transferencia | HISTÓRICO |
| Estatuto AUF vigente y reglamentos AUF (Reglamento General, Código Disciplinario, transferencias, licencias, árbitros, ética) | DOCUMENTO NO LOCALIZADO |
| Reglamento del Campeonato 2025 de Primera "C" de AUF (sitio de liga) | HISTÓRICO |

## 9. Limitaciones

- **No se conservan PDF originales localmente.** El dominio guarda solo el texto extraído y la URL de origen. No hay copia de los archivos fuente para cotejo.
- **Fidelidad por transcripción.** El texto proviene de la salida de web_fetch (HTML convertido a texto). Se pierden formato, paginación y, en algunos casos, notas gráficas. No hubo control contra los originales impresos.
- **Truncamientos y complementos.** La Sección VII del Reglamento General de OFI llegó truncada en el art. 261 y se completó desde la fuente reStructuredText del mismo sitio; el tramo está marcado en el archivo. El Anexo 2023 es un texto extraído de PDF, sin paginación.
- **PDF sin texto.** El PDF "Estatutos del CNF - Elecciones 2024" del Club Nacional de Football no es extraíble; la reforma de tres artículos aprobada, según prensa, el 07/07/2026 no está incorporada.
- **AUF no accesible por la herramienta.** Las secciones "Estatutos" y "Reglamentos" de https://www.auf.org.uy/ existen, pero no cargaron. Todo lo que dependa del texto del Estatuto AUF o de sus reglamentos está sin verificar. La información institucional de AUF (autoridades, reparto de votos del Congreso) es informativa y de vigencia no confirmada.
- **CONMEBOL y FIFA parcialmente accesibles.** El sitio de CONMEBOL no fue accesible; se usaron PDF públicos. Varios PDF de FIFA devolvieron ROBOTS_DISALLOWED. No se obtuvo el texto vigente del Reglamento FIFA de Estatuto y Transferencia de 2026 ni el Código Disciplinario FIFA oficial.
- **Fechas de aprobación.** El portal de OFI no informa la fecha de aprobación del Estatuto consolidado ni de las secciones del Reglamento General (salvo la Sección X: aprobada el 10/12/2022, con vigencia desde 01/01/2023). Se registran solo fechas y circulares de modificación.
- **Cambios posteriores.** Las modificaciones declaradas por OFI llegan hasta el 79º Congreso Ordinario (Circular 2761, 06/10/2025). El portal lista circulares de 2026 (2831 y 2832) cuyo contenido no fue leído.
- **Datos del portal.** La cifra de 4 Confederaciones y 59 Ligas de OFI corresponde a la portada de https://ofi.org.uy/ en la fecha de consulta; no es una lista normativa.
- **Vencimientos próximos.** Las constancias y licencias del régimen transitorio de entrenadores de OFI caducan el 31/12/2026 (RG, Sección XVI i, inc. 5); la nueva versión del Reglamento FIFA de Estatuto y Transferencia y la derogación de la Ley 18.969 rigen desde el 01/01/2027.
- **Jurisprudencia y doctrina.** No se consultó jurisprudencia uruguaya ni doctrina sobre la aplicación de normas FIFA o de las decisiones asociativas.
- **Textos con inconsistencias propias.** El Estatuto de OFI y su Reglamento General contienen divergencias internas (por ejemplo, integración del Tribunal Arbitral en el Estatuto art. 54 y en el RG art. 363; ley electoral citada como 7912 y como 7812). Se transcriben tal cual y se señalan en las síntesis.

## Palabras clave

guía de uso, metodología, BNC-UY, deporte institucional, reglamentación deportiva Uruguay, estados documentales, vigencia verificada, vigencia no confirmada, documento no localizado, metadatos, reglas de respuesta, cita de artículo, fuente oficial, acceso público, descarga, reproducción, mapa de archivos, limitaciones, OFI, AUF, FIFA, CONMEBOL, marco legal deportivo, RAG
