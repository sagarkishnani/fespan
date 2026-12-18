# SPEC 12 — Contenido institucional de Nosotros y footer

> **Estado:** Aprobado
> **Depende de:** SPEC 03, SPEC 04, SPEC 05
> **Fecha:** 2026-12-17
> **Objetivo:** cargar en Nosotros, Inicio y el footer el contenido institucional entregado el 17-12-2026, con portadas nuevas en WebP, comités en tarjetas que abren un modal y dos contactos en el footer.

## Por qué existe esta spec

En la reunión del 17-12-2026 con Maribel Larrabure se entregó el documento "Pagina web-actualizar 17.12.26.docx" y la carpeta `FOTOS/`. El sitio está en `staging`: se publican los datos parciales (apellidos incompletos, teléfono provisional) para mostrar avances en la revisión de la semana siguiente. El texto fuente queda copiado en el **Anexo** para que la spec no dependa de archivos en `Downloads/`.

## Alcance

**Entra:**

1. **Portadas en WebP** (menos de 300 KB cada una, en `public/images/`):
   - **Inicio:** `FOTO PORTADA INICIO/PORTADA - 1 .png` (2050×767) pasa a `home/hero.webp`, que se reemplaza. En desktop se ve igual que hoy. Por debajo de `md`, el encuadre pasa de `object-[62%_center]` a `object-[75%_center]` (mesa y pantalla).
   - **Hero de Nosotros:** `FOTO NOSOTROS/NOSOTROS PORTADA - 1.png` (1402×1122) pasa a `nosotros/hero.webp`, que se reemplaza, en la columna derecha (52%) en desktop y en la caja de 260 px en móvil.
   - **Intro de Nosotros:** `FOTO NOSOTROS/NOSOTROS CONSTRUYENDO UN FUTURO MAS SALUDABLE.png` pasa a `nosotros/futuro-saludable.webp`, como archivo nuevo. `frutas.webp` se queda porque la usa el hero de Contacto.
   - Se actualizan los `imageAlt` en ES, EN y PT.
2. **Footer con dos contactos.** Los campos `phone` y `email` de `global.footer` pasan a una lista `contacts[]`:
   - Secretaría: `secretaria@fespan.org` y `+51 9XXXXX` (provisional).
   - Presidencia: `presidenta@fespan.org` y `+51 979 900 749`.

   `FooterReact.tsx` y `MobileDrawer.tsx` muestran los dos contactos.
3. **Misión, visión y valores.**
   - Las tarjetas de Misión y Visión llevan el texto nuevo completo. La tarjeta de Valores lista los 6 nombres.
   - Se quitan los enlaces "Conoce más" de las tres tarjetas.
   - Se agrega debajo el bloque **"Nuestros valores"**: 6 ítems (título y descripción), en 1 columna por debajo de `md`, 2 en `md` y 3×2 desde `lg`.
4. **Junta directiva** con los datos del Word:
   - Dra. Roxana C. Fernández Condori, Presidenta.
   - Dra. Tamara, Vicepresidenta.
   - Dr. Rodrigo Chamorro, Secretario.
   - Tesorera, con el nombre vacío.

   Cada integrante suma el campo `affiliation` con su sociedad. Solo Roxana tiene foto. Las demás tarjetas muestran las iniciales del nombre (o el cargo, si no hay nombre) sobre `surface-sunken`, en vez de la foto de relleno.
5. **Comités.**
   - El encabezado de la sección pasa a ser "Gobernanza y organización institucional", con los dos párrafos del Word.
   - Debajo van 4 tarjetas: foto reutilizada del sitio, título corto y nombre del comité. Por debajo de `lg` van en `shared/Carousel.tsx`, y desde `lg` en una grilla de 4.
   - Al hacer clic en una tarjeta se abre un **modal** con el número (`01`–`04`), el nombre, el lema y la descripción.
   - El modal usa `lockScroll`/`unlockScroll`, `useFocusTrap` y `data-lenis-prevent`. Se cierra con Esc, con el botón o con el scrim (`bg-content/40`), y devuelve el foco a la tarjeta que lo abrió.
6. **Traducciones** al inglés y al portugués de todo el texto nuevo: misión, visión, valores, comités, gobernanza, cargos, afiliaciones, `alt` y textos de UI del modal en `src/i18n/ui.ts`.

**No entra (para otras specs):**

- Logos de las sociedades miembro, el campo `logo` en `society` y la ASN/EE. UU. en el mapa: van en la **SPEC 13**.
- La franja de alianzas al final de la Home (FINUT, RIN22, Inst. Paraguay Dr. Figueredo, Red San Marcos y UNIFE): también **SPEC 13**.
- Documentos oficiales (estatutos, política de patrocinios y memoria anual) y proceso de afiliación: esperan el material del cliente.
- Una entrada de menú nueva para "Gobernanza".
- Los canales de la página de Contacto, que siguen con su dirección, teléfono y correo actuales.
- Coordinadores e integrantes de cada comité: todavía no están designados.
- Fotos reales de la junta, salvo la de Roxana.
- Las estadísticas de la Home ("12+ países", "5000+ profesionales").

## Modelo de datos

### `tina/collections/global.ts` — `footer`

Salen `phone` y `email`. Entra:

```ts
{
  type: "object",
  name: "contacts",
  label: "Contactos",
  list: true,
  ui: { itemProps: (item) => ({ label: item?.label || "Contacto" }) },
  fields: [
    ...text("label", "Etiqueta"),
    { name: "phone", label: "Teléfono", type: "string" },
    { name: "email", label: "Correo", type: "string" },
  ],
}
```

```json
"contacts": [
  { "label": "Secretaría", "label_en": "Secretariat", "label_pt": "Secretaria", "phone": "+51 9XXXXX", "email": "secretaria@fespan.org" },
  { "label": "Presidencia", "label_en": "Presidency", "label_pt": "Presidência", "phone": "+51 979 900 749", "email": "presidenta@fespan.org" }
]
```

Un teléfono que no tenga al menos 7 dígitos (el provisional con `X`) se muestra como texto, sin `tel:`.

### `tina/collections/about.ts`

**`values.items[]`**: sale `link`. Los campos `icon`, `title` y `text` quedan igual.

**`principles`** (sección nueva, "Nuestros valores"):

```ts
principles: {
  title, title_en, title_pt,
  items: [{ title, title_en, title_pt, text, text_en, text_pt }]
}
```

**`board.members[]`**: `name` cambia su etiqueta a "Nombre". Entra `affiliation` (localizado). La foto es opcional; sin foto se usan las iniciales.

```json
{ "role": "Presidenta", "role_en": "President", "role_pt": "Presidente",
  "name": "Dra. Roxana C. Fernández Condori",
  "affiliation": "Sociedad Peruana de Nutrición y Ciencias de los Alimentos",
  "photo": "/images/equipo/roxana-fernandez.webp", "linkedin": "" }
```

**`committees`** deja de usar `teamObject`:

```ts
committees: {
  title, title_en, title_pt,
  intro, intro_en, intro_pt,
  items: [{
    shortTitle, shortTitle_en, shortTitle_pt,
    name, name_en, name_pt,
    motto, motto_en, motto_pt,
    description, description_en, description_pt,
    image, imageAlt, imageAlt_en, imageAlt_pt
  }]
}
```

`intro` y `description` usan `longText`. El número del comité sale del índice (`01`–`04`), no de un campo.

Fotos reutilizadas, editables desde el CMS:

| Comité | Título corto | Foto |
|---|---|---|
| 01 Científico y Académico | Ciencia e investigación | `/images/actividades/xxv-congreso.webp` |
| 02 Nutrición y Salud Pública | Nutrición y salud | `/images/blog/guias.webp` |
| 03 Relaciones Internacionales y Desarrollo Institucional | Cooperación panamericana | `/images/actividades/congreso-panamericano.webp` |
| 04 Comunicación y Difusión Científica | Divulgación científica | `/images/blog/oficina.webp` |

### `src/i18n/ui.ts`

Claves nuevas en `es`, `en` y `pt`:

- `about.committees.open`: "Ver detalle de {name}".
- `about.committees.close`: "Cerrar".
- `about.principles.carousel` (solo si el bloque usa carrusel; por defecto no lo usa).

### Archivos

| Archivo | Cambio |
|---|---|
| `public/images/home/hero.webp` | Se reemplaza |
| `public/images/nosotros/hero.webp` | Se reemplaza |
| `public/images/nosotros/futuro-saludable.webp` | Nuevo |
| `tina/collections/global.ts`, `tina/collections/about.ts` | Schema |
| `src/content/global/index.json`, `src/content/about/index.json`, `src/content/home/index.json` | Contenido |
| `src/components/shared/FooterReact.tsx`, `src/components/shared/MobileDrawer.tsx` | Lista de contactos |
| `src/components/home/HomeHero.tsx` | Encuadre móvil |
| `src/components/about/AboutValues.tsx` | Sin enlaces |
| `src/components/about/AboutPrinciples.tsx` | Nuevo, `client:tina` |
| `src/components/about/AboutTeam.tsx` | Solo junta; `affiliation` e iniciales |
| `src/components/about/AboutCommittees.tsx` | Nuevo, `client:visible` (carrusel + modal) |
| `src/pages/nosotros.astro` | Monta `AboutPrinciples` y `AboutCommittees` |
| `src/i18n/ui.ts` | Claves del modal |

## Plan de implementación

1. **Portadas.** Convertir las 3 imágenes a WebP (con `sharp`, `cwebp` o `sips`): ancho máximo de 2050 px para el hero de Inicio y de 1200 px para las de Nosotros, ajustando la calidad hasta quedar bajo 300 KB. Actualizar las rutas y los `imageAlt` en `about` y `home`, y el `object-position` móvil en `HomeHero.tsx`. Verificar `/` y `/nosotros` a 390 y 1440 px.
2. **Footer.** Cambiar el schema de `global.footer` a `contacts[]`, migrar `src/content/global/index.json` en el mismo commit y adaptar `FooterReact.tsx` y `MobileDrawer.tsx`. Correr `tinacms build` para regenerar `tina/__generated__/`.
3. **Misión y visión.** Cargar los textos nuevos y la lista de 6 valores en `values.items`. Quitar `link` del schema, del contenido y de `AboutValues.tsx`.
4. **Nuestros valores.** Agregar `principles` al schema y al contenido, crear `AboutPrinciples.tsx` y montarlo en `nosotros.astro` después de `AboutValues`.
5. **Junta.** Agregar `affiliation`, cargar los 4 integrantes, dejar sin foto a todos menos Roxana y mostrar las iniciales en `AboutTeam.tsx`. Quitar de `AboutTeam` la variante `committees`.
6. **Comités: tarjetas.** Nuevo schema de `committees`, contenido con intro y 4 ítems, `AboutCommittees.tsx` con encabezado y `Carousel`, montado con `client:visible`. Sin modal todavía: las tarjetas no son interactivas.
7. **Comités: modal.** Convertir cada tarjeta en `<button>` que abre el modal, con scroll lock, focus trap, Esc, scrim y devolución del foco. Agregar las claves de `ui.ts`.
8. **Traducciones.** Completar `_en` y `_pt` de todo el contenido nuevo y revisar `/en/nosotros` y `/pt/nosotros`. Correr `npm run build` sin errores.

## Criterios de aceptación

- [ ] `public/images/home/hero.webp`, `public/images/nosotros/hero.webp` y `public/images/nosotros/futuro-saludable.webp` pesan menos de 300 KB cada uno.
- [ ] En `/` a 390 px, el hero muestra la mesa y la pantalla, no solo el fondo verde.
- [ ] En `/nosotros`, el hero muestra la foto del equipo con banderas y la intro, la foto del globo.
- [ ] El hero de `/contacto` sigue mostrando `frutas.webp`.
- [ ] El footer muestra Secretaría (`secretaria@fespan.org`, `+51 9XXXXX`) y Presidencia (`presidenta@fespan.org`, `+51 979 900 749`).
- [ ] El drawer móvil muestra los mismos dos contactos.
- [ ] El teléfono provisional no es un enlace `tel:`; el de Presidencia sí.
- [ ] Ningún correo del sitio termina en `fespan.com`.
- [ ] Las tarjetas de Misión y Visión muestran el texto del Anexo, y la de Valores, los 6 nombres.
- [ ] Ninguna de las tres tarjetas tiene enlace "Conoce más".
- [ ] El bloque "Nuestros valores" muestra 6 ítems, en 3 columnas a 1440 px y en 1 columna a 390 px.
- [ ] La junta muestra 4 tarjetas con cargo, nombre y afiliación, sin el texto "[Nombre y país]".
- [ ] La tarjeta de Tesorería no muestra nombre y no se rompe visualmente.
- [ ] Solo la tarjeta de Roxana tiene foto; las otras muestran las iniciales o el cargo.
- [ ] La sección de comités se titula "Gobernanza y organización institucional" y muestra los dos párrafos de intro.
- [ ] Hay 4 tarjetas de comités con foto, título corto y nombre.
- [ ] A 390 px, las tarjetas de comités se deslizan con el carrusel; a 1440 px son una grilla de 4.
- [ ] Clic o Enter sobre una tarjeta abre el modal con el número, el nombre, el lema y la descripción del comité correcto.
- [ ] Con el modal abierto, la rueda del mouse no mueve la página y `Tab` no sale del modal.
- [ ] Esc, el botón de cerrar y el clic en el scrim cierran el modal, y el foco vuelve a la tarjeta.
- [ ] `/en/nosotros` y `/pt/nosotros` muestran misión, visión, valores, junta, gobernanza y comités traducidos, sin texto en español.
- [ ] El panel de Tina (`/admin`) permite editar los contactos del footer, la afiliación de la junta y cada comité.
- [ ] `npm run build` termina sin errores.
- [ ] Ningún archivo nuevo de `src/` contiene hex ni comentarios que expliquen *qué* hace el código.

## Decisiones tomadas y descartadas

- **Sí:** dividir el material de la reunión en SPEC 12 (contenido institucional) y SPEC 13 (logos y alianzas). Una sola spec tocaba Home, Nosotros, Miembros, footer, schemas e imágenes.
- **Sí:** comités en tarjetas con modal. La referencia de la doctora pide 4 tarjetas visuales, y el texto es demasiado largo para la tarjeta.
- **No:** acordeón. Se había acordado en la reunión, pero se descartó al ver la referencia y por pedido explícito de un modal.
- **Sí:** fotos de comités reutilizadas del sitio. Son editables desde el CMS mientras llegan fotos propias.
- **No:** fotos de la referencia del Word (son de otro sitio) ni stock de Unsplash por ahora.
- **Sí:** "Gobernanza y organización institucional" como encabezado de Comités en Nosotros.
- **No:** una entrada de menú nueva. El header ya no tiene espacio entre 1024 y 1279 px.
- **Sí:** mantener las 3 tarjetas de misión, visión y valores, y sumar el bloque "Nuestros valores" con las descripciones.
- **No:** modal para los valores. Seis textos cortos se leen bien en una grilla.
- **Sí:** publicar datos parciales (Dra. Tamara, Dr. Rodrigo Chamorro, Tesorera sin nombre, teléfono `+51 9XXXXX`). El sitio está en `staging`.
- **Sí:** iniciales en vez de la foto de relleno `miembro-2.webp`. Una foto de otra persona junto a un nombre real induce a error.
- **Sí:** número del comité calculado por el índice. Un campo aparte se desincroniza al reordenar en el CMS.
- **Sí:** traducciones al inglés y al portugués hechas en esta spec, no dejar el español como fallback.
- **Sí:** `futuro-saludable.webp` como archivo nuevo en vez de pisar `frutas.webp`, que usa Contacto.
- **Definición rápida:** el encabezado y el alcance se confirmaron. El modelo de datos, el plan, los criterios, las decisiones y los riesgos se escribieron sin confirmación sección por sección, a pedido del usuario ("asume el resto y guarda").

## Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| TinaCloud indexa por rama: un schema nuevo compilado contra el índice viejo de `staging` falla. | Hacer push del schema y esperar el reindexado de TinaCloud antes del build; en local, modo sin credenciales. |
| Quitar `phone`/`email` del footer rompe lecturas que queden en otro componente. | Buscar `footer.phone` y `footer.email` en `src/` antes del commit (hoy: `FooterReact.tsx` y `MobileDrawer.tsx`). |
| La portada de Inicio es muy panorámica y en móvil puede quedar sin sujeto. | Ajustar el `object-position` a 390 px; si no alcanza, pedir al cliente una versión vertical. |
| La foto del hero de Nosotros está generada con IA con la cara de Roxana. | Es material entregado por el cliente; Maribel la reemplaza cuando lleguen las fotos originales. |
| El teléfono provisional queda publicado por olvido. | Queda listado en los pendientes del cliente; Maribel lo edita en el CMS (capacitación acordada). |
| El modal choca con Lenis o con el header oculto. | Seguir el patrón de paneles de `CLAUDE.md`: hermano del contenido, `fixed`, `data-lenis-prevent` y `lockScroll`. |

## Lo que **no** entra en esta spec

- Logos de sociedades miembro y ASN/EE. UU. en el mapa (SPEC 13).
- Franja de alianzas en la Home (SPEC 13).
- Estatutos, política de patrocinios, memoria anual y proceso de afiliación.
- Entrada de menú "Gobernanza".
- Canales de la página de Contacto.
- Coordinadores e integrantes de los comités, y fotos reales de la junta.
- Estadísticas de la Home.

## Anexo — Texto fuente (español)

### Misión

Promover, fortalecer y articular la cooperación científica, académica y profesional entre las sociedades y organizaciones de nutrición de las Américas y el Caribe, impulsando la generación, difusión e intercambio de conocimiento científico, la investigación, la innovación y la formación continua de los profesionales vinculados a la nutrición y la alimentación.

Asimismo, contribuir al desarrollo de posicionamientos técnicos, recomendaciones y propuestas sustentados en la mejor evidencia científica disponible, fomentando el diálogo interdisciplinario, la colaboración regional y la participación en iniciativas que favorezcan la salud pública, la seguridad alimentaria y nutricional y el bienestar de las poblaciones de las Américas y el Caribe.

### Visión

Ser una organización científica de referencia en el ámbito de la nutrición en las Américas y el Caribe, reconocida por su liderazgo, excelencia académica y contribución al desarrollo del conocimiento científico, la innovación, la cooperación regional y la formulación de políticas públicas basadas en evidencia, orientadas a mejorar la salud y la calidad de vida de las poblaciones a lo largo del curso de vida.

(El original dice "las Américas Américas"; se corrige la duplicación.)

### Valores

1. **Excelencia científica.** Promovemos el rigor académico, la calidad de la investigación y la generación, actualización y difusión de conocimiento sustentado en evidencia científica.
2. **Cooperación y solidaridad regional.** Fomentamos la colaboración, el intercambio de experiencias y la integración entre las sociedades científicas, instituciones académicas y profesionales de los países de las Américas, reconociendo la diversidad de sus contextos y realidades.
3. **Integridad y ética.** Actuamos con transparencia, responsabilidad, honestidad intelectual e independencia científica, preservando la autonomía institucional y el compromiso con el interés público.
4. **Innovación y pensamiento crítico.** Impulsamos nuevas perspectivas, soluciones y enfoques interdisciplinarios que contribuyan a responder a los desafíos actuales y emergentes de la nutrición y la alimentación.
5. **Inclusión y equidad.** Reconocemos la diversidad social, cultural, económica y epidemiológica de las poblaciones de las Américas, promoviendo oportunidades de participación, colaboración y desarrollo científico en condiciones de equidad.
6. **Compromiso con la salud pública.** Orientamos nuestras acciones a contribuir a la prevención de las diferentes formas de malnutrición, la promoción de una alimentación saludable y sostenible y la mejora de la salud y el bienestar de las poblaciones a lo largo del curso de vida.

### Junta directiva

| Cargo | Nombre | Afiliación |
|---|---|---|
| Presidenta | Dra. Roxana C. Fernández Condori | Sociedad Peruana de Nutrición y Ciencias de los Alimentos |
| Vicepresidenta | Dra. Tamara | Sociedad Brasileña de Alimentación y Nutrición |
| Secretario | Dr. Rodrigo Chamorro | Sociedad Chilena de Nutrición, Bromatología y Toxicología |
| Tesorera | (vacío) | Sociedad Boliviana de Nutrición |

### Gobernanza y organización institucional

La Federación de Sociedades Panamericanas de Nutrición (FESPAN) desarrolla sus actividades mediante una estructura organizativa orientada al liderazgo científico, la cooperación regional, la articulación institucional y la difusión del conocimiento en nutrición.

Su organización promueve la participación de sociedades científicas, especialistas e investigadores de las Américas y el Caribe, mediante comités permanentes y grupos de trabajo que contribuyen al cumplimiento de sus objetivos institucionales y al fortalecimiento de la nutrición como campo científico y disciplina fundamental para la salud pública.

### Comités permanentes

**01. Comité Científico y Académico** — *Generación de conocimiento · Excelencia académica · Investigación*
Promueve el desarrollo científico y académico de FESPAN mediante la investigación, la cooperación entre investigadores, la organización de actividades científicas y la difusión del conocimiento. Impulsa el intercambio de experiencias y la formación continua de los profesionales de nutrición y áreas afines.

**02. Comité de Nutrición y Salud Pública** — *Salud pública · Evidencia científica · Políticas nutricionales*
Contribuye al análisis y abordaje de los principales desafíos de la nutrición y la alimentación en las Américas. Promueve recomendaciones y posicionamientos técnicos sustentados en evidencia científica, así como iniciativas orientadas a fortalecer la salud pública, la seguridad alimentaria y nutricional y el bienestar de las poblaciones.

**03. Comité de Relaciones Internacionales y Desarrollo Institucional** — *Integración panamericana · Cooperación · Alianzas estratégicas*
Fortalece la presencia y articulación de FESPAN en el ámbito regional e internacional, promoviendo la integración de sociedades científicas, la cooperación entre países y las relaciones con universidades, organismos internacionales e instituciones vinculadas a la nutrición.

**04. Comité de Comunicación y Difusión Científica** — *Comunicación · Divulgación · Posicionamiento internacional*
Promueve la visibilidad y el posicionamiento institucional de FESPAN mediante estrategias de comunicación y divulgación científica. Coordina la difusión de actividades, publicaciones, iniciativas y pronunciamientos institucionales a través de la página web, redes sociales y otros canales de comunicación.
