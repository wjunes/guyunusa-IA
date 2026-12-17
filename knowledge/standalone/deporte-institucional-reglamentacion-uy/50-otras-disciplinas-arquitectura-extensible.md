# Arquitectura para incorporar otras disciplinas deportivas al dominio (estado: PENDIENTE)

## Metadatos del documento

- **ID documental:** ARQUITECTURA-OTRAS-DISCIPLINAS-50
- **Dominio:** deporte-institucional-reglamentacion-uy (BNC-UY)
- **Tipo de documento:** diseño de arquitectura documental del dominio (NO es un documento oficial ni una norma)
- **Alcance:** plantillas, convenciones y procedimiento para incorporar la normativa institucional de básquetbol, rugby, voleibol, handball, hockey, atletismo, ciclismo, natación, tenis y automovilismo
- **Estado de la investigación de estas disciplinas:** PENDIENTE para las diez. Ninguna disciplina distinta del fútbol fue investigada documentalmente en este dominio
- **Fecha de referencia:** 2026-12-12
- **Documentos relacionados:** 00-guia-uso-y-metodologia.md, 02-registro-documental.md, 03-marco-legal-nacional-deporte.md, 41-nacional-estatuto.md; dominios existentes `basquet-uy` y `deportes-uy` (archivo 24-sistema-deportivo-cou.md)

## Aviso de uso

Este archivo describe cómo se incorporarán otras disciplinas; no contiene normativa de ninguna de ellas. No se inventan federaciones, direcciones web ni documentos: solo se nombran las federaciones que ya aparecen en los dominios existentes `basquet-uy` y `deportes-uy`, y para todas ellas la documentación normativa (estatutos, reglamentos, códigos) NO fue relevada. Los nombres de archivo de ejemplo de la sección 4 son ilustrativos y no existen.

## 1. Estado actual por disciplina

| Disciplina | Estado de la investigación documental | Organización mencionada en dominios existentes (sin documentación normativa relevada) | Dónde se la menciona |
|---|---|---|---|
| Básquetbol | PENDIENTE | Federación Uruguaya de Basketball (FUBB), afiliada a FIBA y FIBA Américas; Liga Uruguaya de Básquetbol (LUB), organizada por la FUBB | `basquet-uy`: federacion-uruguaya-de-basketball.md, liga-uruguaya.md y clubes-historicos.md. Además, 03-marco-legal-nacional-deporte.md registra que la Ley 17.951 art. 2, la Ley 19.534 art. 1-BIS y el Decreto 268/017 art. 3 mencionan a la federación de básquetbol |
| Rugby | PENDIENTE | Unión de Rugby del Uruguay (URU) | `deportes-uy`: 15-rugby-los-teros.md; 24-sistema-deportivo-cou.md |
| Voleibol | PENDIENTE | Ninguna mencionada en `basquet-uy` ni en `deportes-uy` | No hay referencias |
| Handball | PENDIENTE | Ninguna mencionada en `basquet-uy` ni en `deportes-uy` | No hay referencias |
| Hockey | PENDIENTE | Federación Uruguaya de Hockey (FUH), hockey sobre césped | `deportes-uy`: 23-deporte-femenino.md |
| Atletismo | PENDIENTE | FAU (según 24-sistema-deportivo-cou.md; las palabras clave de 16-atletismo-uruguay.md la nombran "Federación Atlética Uruguay") | `deportes-uy`: 16-atletismo-uruguay.md; 24-sistema-deportivo-cou.md |
| Ciclismo | PENDIENTE | Federación Ciclista del Uruguay (FCU) | `deportes-uy`: 18-ciclismo-uruguay.md; 24-sistema-deportivo-cou.md |
| Natación | PENDIENTE | Federación Uruguaya de Natación (FUNAN) | `deportes-uy`: 21-natacion-y-acuaticos.md; 24-sistema-deportivo-cou.md |
| Tenis | PENDIENTE | Asociación Uruguaya de Tenis (AUT) | `deportes-uy`: 22-tenis-y-otros-individuales.md |
| Automovilismo | PENDIENTE | Ninguna mencionada en `basquet-uy` ni en `deportes-uy` | No hay referencias |

Otras federaciones mencionadas en `deportes-uy` y también con documentación normativa NO relevada, por si se amplía el alcance: judo (FUJ), remo (FURE), gimnasia (FUG), boxeo, karate, tiro y vela (24-sistema-deportivo-cou.md, 20-deportes-combate.md y 22-tenis-y-otros-individuales.md). Estas disciplinas no están en el alcance de este archivo.

Lo único con texto normativo relacionado con el básquetbol que contiene hoy el dominio es el Capítulo X "De la comisión de Basketball" (arts. 40 a 43) del estatuto del Club Nacional de Football (41-nacional-estatuto.md): regula una comisión interna de un club y no sustituye ni representa los estatutos o reglamentos de la FUBB ni de la LUB.

## 2. Marco legal transversal ya verificado (aplica a todas las disciplinas del deporte federado)

Fuente: 03-marco-legal-nacional-deporte.md (IMPO, consulta 2026-12-12). Las siguientes normas no son específicas del fútbol:

- Ley 19.828 art. 11: el deporte federado se organiza en clubes (asociaciones civiles o SAD), federaciones (asociaciones civiles de segundo grado) y confederaciones (tercer grado); la federación es entidad dirigente cuando la Secretaría Nacional del Deporte (SND) la reconoce. Art. 5 lit. E y Decreto 312/021 art. 1: la SND solo reconoce una única entidad dirigente por disciplina.
- Ley 19.828 arts. 12 a 14: ciclo electoral ajustado al ciclo olímpico, reelección presidencial limitada y plazo de adecuación de estatutos. Esto da un contenido mínimo común a los estatutos de cualquier federación reconocida.
- Ley 17.292 arts. 66 a 68 y Ley 19.924 art. 97: forma jurídica de clubes y federaciones y registro obligatorio en el Registro de Instituciones Deportivas.
- Decreto-Ley 15.089 y Decreto 312/021 art. 7: el MEC aprueba estatutos y ejerce la policía administrativa sobre asociaciones civiles deportivas; la SND informa de forma preceptiva (Ley 17.296 art. 427).
- Ley 19.828 art. 7 y Decreto 312/021 art. 5: título habilitante para entrenadores y otros técnicos del deporte federado.
- Ley 19.828 art. 21 y Decreto 312/021 arts. 8 a 14: carné del deportista y certificado de aptitud deportiva.

Estas normas se leen antes de incorporar la normativa propia de cualquier federación, porque delimitan qué puede regular la federación.

## 3. Relación con los dominios existentes

| Dominio o archivo | Qué contiene | Relación con este dominio | Regla de coordinación |
|---|---|---|---|
| `basquet-uy` | Historia, selección, competencias, clubes históricos, estadísticas, glosario y FAQ del básquetbol uruguayo. Describe la FUBB (órganos: Asamblea General, Comisión Directiva y comisiones técnicas), su afiliación a FIBA y la Liga Uruguaya de Básquetbol | Es la fuente de contexto histórico y divulgativo. NO contiene los estatutos ni reglamentos de la FUBB ni de la LUB | Las fichas normativas del rango 51 de este dominio enlazan a `basquet-uy` para contexto y no duplican su historia; las afirmaciones de `basquet-uy` sobre estructura institucional no se usan como texto normativo y se rotulan como fuente secundaria hasta contrastarlas con el estatuto de la FUBB |
| `deportes-uy` | Panorama del deporte uruguayo, fútbol, rugby, atletismo, ciclismo, natación, tenis y otros, deporte femenino, glosario y fuentes | Aporta los nombres de las organizaciones de las demás disciplinas listadas en la sección 1 | Solo se toman de allí los nombres de las organizaciones; sus datos de fundación, afiliaciones y estructura son contexto y deben verificarse en fuente oficial antes de usarse |
| `sistema-deportivo-cou` (archivo 24-sistema-deportivo-cou.md de `deportes-uy`) | Resumen del Comité Olímpico Uruguayo (COU), del sistema de federaciones y de la formación en el ISEF | Complementa la vista del sistema; el COU se rige por sus estatutos y por disposiciones internacionales siempre que no contravengan las normas nacionales (Ley 19.828 art. 19, según 03) | Es un archivo de contexto, no un registro normativo. Los estatutos del COU NO fueron relevados |

Inconsistencias detectadas al leer los dominios existentes (para no propagarlas):

- 24-sistema-deportivo-cou.md atribuye el apoyo estatal al "Ministerio de Deporte y Juventud". Según 03-marco-legal-nacional-deporte.md, la Ley 19.331 creó la Secretaría Nacional del Deporte como órgano desconcentrado dependiente de la Presidencia y le transfirió las atribuciones deportivas del Ministerio de Turismo y Deporte; la denominación "Ministerio de Deporte y Juventud" figura solo en textos históricos (Decreto 223/001, Ley 17.296 art. 427), que deben leerse con la sustitución por la SND (Ley 19.924 art. 96). Para este dominio, el organismo vigente es la SND.
- El archivo 26-fuentes-referencias.md de `deportes-uy` cita la Ley 19.315 como "Estatuto del Deportista Profesional", pero la Ley 19.315 es la Ley Orgánica Policial (corrección documentada en 03-marco-legal-nacional-deporte.md).
- 24-sistema-deportivo-cou.md dice que existen más de 40 federaciones y no las lista; este dominio no usa esa cifra como dato verificado.

## 4. Convención de nombres de archivo

### 4.1 Rangos numéricos

| Rango | Contenido |
|---|---|
| 00 a 06 | Guías, síntesis y registros del dominio |
| 10 a 29 | OFI |
| 30 a 39 | AUF, FIFA, CONMEBOL y marco legal nacional (previstos por el esquema de numeración) |
| 40 a 49 | Clubes de fútbol (40 divisiones y formas jurídicas; 41 Nacional; 42 registro por club; 43 a 49 libres para estatutos de otros clubes) |
| 50 a 59 | Otras disciplinas; el 50 es este archivo |
| 90 a 92 | Glosario, fuentes y preguntas frecuentes |

Subrango por disciplina (propuesta; requiere actualizar el esquema de la sección 8.1 de 00-guia-uso-y-metodologia.md, que hoy asigna el 50 a "otras disciplinas" en general):

| Prefijo | Disciplina |
|---|---|
| 51 | Básquetbol |
| 52 | Rugby |
| 53 | Voleibol |
| 54 | Handball |
| 55 | Hockey |
| 56 | Atletismo |
| 57 | Ciclismo |
| 58 | Natación |
| 59 | Tenis |
| 60 | Automovilismo (el rango 50 a 59 solo tiene nueve prefijos para diez disciplinas; la extensión 60 a 69 no está asignada hoy a ningún contenido) |

### 4.2 Patrón del nombre

`<prefijo>-<disciplina>-<institucion>-<documento>.md`, todo en minúsculas, sin tildes ni eñes, con guiones. Varios archivos de una misma disciplina comparten el prefijo y se distinguen por institución y documento, como ocurre con los archivos 11 a 26 de OFI. Si un documento se divide por tamaño, se usa el sufijo `-p1`, `-p2` (como en 17-ofi-rg-seccion-07-sector-arbitros-p1.md). Ejemplos ilustrativos (NO existen): `51-basquet-fubb-estatuto.md`, `51-basquet-fubb-reglamento-general.md`, `52-rugby-uru-estatuto.md`.

### 4.3 Identificadores

El ID documental sigue el patrón `DEP-<INSTITUCION>-<TIPO>-<NN>` definido en la sección "Normalización de IDs documentales" de 02-registro-documental.md (por ejemplo, un estatuto de la FUBB tendría un ID `DEP-FUBB-EST-01`). Cada alta se registra en 02-registro-documental.md con su equivalencia.

## 5. Plantilla de ficha de organización

La ficha se redacta como sección del registro (02) o como archivo propio del rango 51 a 60 cuando existan documentos incorporados. Campos:

| Campo | Contenido |
|---|---|
| Nombre oficial y sigla | Tal como figura en su estatuto o en la fuente oficial; si solo consta en un dominio de contexto, rotularlo "según `basquet-uy`" o "según `deportes-uy`" |
| Disciplina | Una disciplina por ficha |
| Nivel | Club, federación (segundo grado) o confederación (tercer grado), según Ley 19.828 art. 11 |
| Forma jurídica | Asociación civil o SAD, con la evidencia y su rótulo (VERIFICADA, VERIFICADA PARCIALMENTE o NO VERIFICADA, como en 40) |
| Reconocimiento como entidad dirigente | Si la SND la reconoce como entidad dirigente de la disciplina (Ley 19.828 art. 5 lit. E): verificado o NO VERIFICADO |
| Afiliaciones | Organismo continental e internacional con la fuente. No se asumen |
| Sitio oficial | Solo si fue verificado; si no, "NO VERIFICADO" y el motivo (bloqueo, error, redirección) |
| Autoridades | Informativas, con fecha de captura; no normativas |
| Órganos según el estatuto | Solo con cita de artículo, cuando el estatuto esté incorporado |
| Documentos relevados | Tabla con ID, título oficial, URL exacta observada, estado de vigencia (uno de los seis) y acceso |
| Documentos NO LOCALIZADOS | Lista con la vía oficial de solicitud |
| Relaciones | Entidad internacional y normas aplicables; no se asume jerarquía lineal (ver 01) |
| Cobertura normativa en BNC-UY | Una de: TEXTO INCORPORADO, SOLO URL (sin texto indexable), DOCUMENTO NO LOCALIZADO |
| Fecha de consulta | AAAA-MM-DD |

## 6. Plantilla de metadatos de un documento

Basada en el esquema de metadatos de 00-guia-uso-y-metodologia.md (sección 4):

```
# <Título oficial del documento>

## Metadatos del documento

- **ID documental:** DEP-<INSTITUCION>-<TIPO>-<NN>
- **Institución:** <nombre y sigla>
- **Tipo de organización:** <asociación civil / SAD / federación / confederación>
- **Disciplina deportiva:** <disciplina>
- **Título oficial:** <tal como figura en la fuente>
- **Organismo emisor:** <órgano que lo aprueba>
- **Fecha de aprobación:** <fecha o NO CONSTA>
- **Fecha de publicación / actualización:** <fecha, circular o resolución, o NO CONSTA>
- **Versión:** <edición o texto consolidado>
- **Estado de vigencia:** <uno de los seis estados>
- **Evidencia de vigencia:** <qué se observó>
- **Ámbito de aplicación:** <a quiénes y dónde>
- **URL de acceso (fuente original):** <URL exacta observada o vacío>
- **Fecha de consulta:** <AAAA-MM-DD>
- **Método de captura:** <herramienta y tratamiento>
- **Documentos relacionados:** <archivos del dominio>
- **Observaciones y limitaciones:** <truncamientos, divergencias>

## Aviso de uso

## Texto normativo extraído

## Palabras clave (sección final de cada archivo)
```

Los seis estados de vigencia son los únicos permitidos: VIGENTE VERIFICADO, VIGENTE CON MODIFICACIONES, HISTÓRICO, DEROGADO O SUSTITUIDO, VIGENCIA NO CONFIRMADA y DOCUMENTO NO LOCALIZADO. Los archivos del dominio no llevan YAML frontmatter, empiezan con un título `#`, usan secciones `##` y cierran con "Palabras clave" (15 a 25 términos).

## 7. Procedimiento de alta documental, paso a paso

1. **Delimitar la disciplina y la organización.** Elegir una disciplina y una organización de la sección 1; usar solo nombres que figuren en esa sección o en una fuente oficial que se registre. Anotar en la ficha cuáles son clubes, federación y confederación (Ley 19.828 art. 11).
2. **Leer el marco legal transversal** (sección 2) y registrar si la federación fue reconocida por la SND como entidad dirigente; si no puede verificarse, rotularlo NO VERIFICADO.
3. **Localizar el sitio oficial** de la organización y comprobar que es oficial (no un sitio de hinchas, de apuestas o ajeno). Registrar los dominios con ROBOTS_DISALLOWED o error de cliente y no eludirlos.
4. **Inventariar los documentos** públicos: estatuto, reglamento general, códigos disciplinarios, reglamentos de competencia, de transferencias y de árbitros, memorias y balances. Para cada uno, anotar la URL exacta realmente observada. Si el botón o el enlace no expone la URL, anotarlo y no inventarla.
5. **Leer el documento** y verificar que el texto es extraíble. Si es un PDF sin capa de texto, registrarlo como SOLO URL (sin texto indexable) y pedir una versión con texto.
6. **Asignar el estado de vigencia** con los criterios de la sección 3 de 00-guia-uso-y-metodologia.md; una fuente secundaria (prensa, Wikipedia) nunca funda por sí sola el estado VIGENTE VERIFICADO.
7. **Incorporar el texto** como archivo con el nombre de la sección 4.2, con los metadatos de la sección 6, conservando la numeración de artículos y las marcas de modificación. Sin texto no se declara cobertura completa.
8. **Registrar el documento** en 02-registro-documental.md con su ID canónico y su ID original, y las vías de solicitud de los documentos NO LOCALIZADOS (organismos oficiales verificados; sin enlaces inventados).
9. **Actualizar los archivos de apoyo:** mapa de archivos de 00-guia-uso-y-metodologia.md, glosario (90), fuentes (91, con URL observada, fecha de consulta y estado de acceso) y preguntas frecuentes (92), estas últimas solo con respuestas sustentadas en texto incorporado.
10. **Verificar:** comprobar con búsqueda de texto cada artículo citado; revisar que no queden datos sin verificar; contar 15 a 25 palabras clave; confirmar que no hay frontmatter.
11. **Cerrar el alta** cambiando el estado de la disciplina en la tabla de la sección 1 de PENDIENTE a EN CURSO o COMPLETADO PARCIALMENTE, y anotar qué falta. Ninguna disciplina puede figurar como completa si hay documentos normativos sin texto.

## 8. Controles de calidad

- No se inventan federaciones, direcciones web ni documentos.
- Los nombres de organizaciones de `basquet-uy` y `deportes-uy` son punto de partida, no evidencia normativa.
- Se separa texto normativo de interpretación, como en las reglas de respuesta de 00-guia-uso-y-metodologia.md.
- Si una organización usa denominaciones propias de sus órganos (por ejemplo "Consejo Ejecutivo" en OFI y "Comité Ejecutivo" en la web de la AUF), se conserva la denominación de su propio estatuto y no se asimila a la de otra institución.

## Palabras clave

otras disciplinas deportivas, arquitectura documental, básquetbol, FUBB, Liga Uruguaya de Básquetbol, rugby, URU, voleibol, handball, hockey, atletismo, ciclismo, natación, tenis, automovilismo, convención de nombres de archivo, plantilla de metadatos, ficha de organización, procedimiento de alta documental, Comité Olímpico Uruguayo, basquet-uy, deportes-uy
