# SPEC 13 — Logos de sociedades miembro y alianzas en la Home

> **Estado:** Aprobado
> **Depende de:** SPEC 06, SPEC 12
> **Fecha:** 2026-12-17
> **Objetivo:** mostrar los logos de las sociedades miembro en `/miembros`, sumar la ASN (Estados Unidos) como sociedad y mover la franja de alianzas al final de la Home con las instituciones acordadas el 17-12-2026.

## Por qué existe esta spec

Sale de la misma reunión que la SPEC 12. Se separó porque toca otras áreas: la colección `society`, el mapa de `/miembros` y la Home. Los logos de las sociedades vinieron en `Downloads/FOTOS/FOTO NOSOTROS/`. Los de las alianzas todavía no: el cliente tiene que pedir autorización a cada institución. Por eso la franja se publica en `staging` solo con los nombres.

## Alcance

**Entra:**

1. **Campo `logo` en la colección `society`** (tipo `image`, opcional).
2. **Logos de las sociedades** en `public/images/miembros/logos/`:
   - `logo_SAN_top.png` pasa a `san.png` (Sociedad Argentina de Nutrición).
   - `logotipo-SBAN.png` pasa a `sban.png` (Sociedad Brasileña de Alimentación y Nutrición).
   - `logo_Sochinut.png` pasa a `sochinut.png` (Sociedad Chilena de Nutrición, Bromatología y Toxicología).
   - `logo-ASN.png` pasa a `asn.png` (American Society for Nutrition).
   - Bolivia queda sin logo: está pendiente.
3. **ASN como sociedad miembro.**
   - Nuevo `src/content/societies/american-society-for-nutrition.json` con `countryCode: "us"`, `order: 5`.
   - `us` se suma a `SOCIETY_COUNTRIES`, a `src/data/america-map.json` (silueta), a `src/data/countryPins.ts` (pin) y a `translateTerm` (Estados Unidos / United States / Estados Unidos).
4. **Logos en `/miembros`.**
   - Cada fila del directorio muestra el logo a la derecha, en una caja `bg-surface` de 40×96 px (`object-contain`), desde `md`. Por debajo de `md` no va en la fila, por espacio.
   - La tarjeta de la sociedad seleccionada (`SocietyCard`) muestra el logo arriba del país, en una caja `bg-surface` de 48 px de alto y radio de 12.
   - Sin logo, no se muestra ninguna caja.
5. **Alianzas al final de la Home.**
   - La sección `allies` sale de `about` (schema, contenido y `AboutTransparency.tsx`) y entra en `home`.
   - La franja animada (marquee) se extrae a `src/components/shared/AllyMarquee.tsx` y la usa el nuevo `src/components/home/HomeAllies.tsx`, montado después de `HomeNews` en `src/pages/index.astro` con `client:tina`.
   - Contenido: FINUT, RIN22, Instituto Dr. Figueredo (Paraguay), Red San Marcos y UNIFE, sin logo. Se ven como las tiles de texto con borde punteado que ya existen.
   - Título "Alianzas" y texto "Instituciones con las que FESPAN colabora", en ES, EN y PT.

**No entra (para otras specs):**

- Logos de las alianzas: se suben desde el CMS cuando lleguen las autorizaciones.
- Logo de la Sociedad Boliviana de Nutrición.
- Otras sociedades o federaciones a las que el cliente va a escribir.
- Agrupar las alianzas por tipo (instituciones, universidades, sociedades científicas).
- Logos de las sociedades en la Home o en Nosotros.
- Rediseño del mapa o de los filtros de `/miembros`.
- Documentos oficiales y proceso de afiliación.

## Modelo de datos

### `tina/collections/society.ts`

```ts
export const SOCIETY_COUNTRIES = [
  { value: "ar", label: "Argentina" },
  { value: "bo", label: "Bolivia" },
  { value: "br", label: "Brasil" },
  { value: "cl", label: "Chile" },
  { value: "us", label: "Estados Unidos" },
];
```

Campo nuevo, después de `url`:

```ts
{ name: "logo", label: "Logo", type: "image" }
```

### `src/content/societies/american-society-for-nutrition.json`

```json
{
  "name": "Sociedad Americana de Nutrición",
  "name_en": "American Society for Nutrition",
  "name_pt": "Sociedade Americana de Nutrição",
  "countryCode": "us",
  "city": "Rockville, Estados Unidos",
  "city_en": "Rockville, United States",
  "city_pt": "Rockville, Estados Unidos",
  "url": "https://nutrition.org/",
  "logo": "/images/miembros/logos/asn.png",
  "order": 5
}
```

Las sociedades de Argentina, Brasil y Chile suman su `logo`.

### `SocietyModel` (`MembersDirectory.tsx`)

Suma `logo: string` (vacío si no hay). `src/pages/miembros.astro` lo llena con `mediaUrl(society.logo)`.

### `tina/collections/home.ts`

Entra `allies`, con la misma forma que hoy tiene en `about.ts`:

```ts
allies: {
  title, title_en, title_pt,
  text, text_en, text_pt,
  items: [{ name, logo, url }]
}
```

`about.ts` pierde `allies`.

### `src/content/home/index.json`

```json
"allies": {
  "title": "Alianzas", "title_en": "Partnerships", "title_pt": "Alianças",
  "text": "Instituciones con las que FESPAN colabora",
  "text_en": "Institutions FESPAN works with",
  "text_pt": "Instituições com as quais a FESPAN colabora",
  "items": [
    { "name": "FINUT", "logo": "", "url": "" },
    { "name": "RIN22", "logo": "", "url": "" },
    { "name": "Instituto Dr. Figueredo (Paraguay)", "logo": "", "url": "" },
    { "name": "Red San Marcos", "logo": "", "url": "" },
    { "name": "UNIFE", "logo": "", "url": "" }
  ]
}
```

Las URLs quedan vacías hasta que el cliente las confirme.

### Archivos

| Archivo | Cambio |
|---|---|
| `public/images/miembros/logos/{san,sban,sochinut,asn}.png` | Nuevos |
| `tina/collections/society.ts` | `us` y `logo` |
| `tina/collections/home.ts`, `tina/collections/about.ts` | `allies` pasa de `about` a `home` |
| `src/content/societies/*.json` | `logo`; archivo nuevo de la ASN |
| `src/content/home/index.json`, `src/content/about/index.json` | `allies` |
| `src/data/america-map.json`, `src/data/countryPins.ts` | Silueta y pin de `us` |
| `src/i18n/ui.ts` (`translateTerm`) | Estados Unidos |
| `src/pages/miembros.astro`, `src/components/members/MembersDirectory.tsx` | Logo |
| `src/components/shared/AllyMarquee.tsx` | Nuevo (extraído de `AboutTransparency`) |
| `src/components/home/HomeAllies.tsx` | Nuevo |
| `src/components/about/AboutTransparency.tsx` | Solo documentos |
| `src/pages/index.astro` | Monta `HomeAllies` |

## Plan de implementación

1. **Logos en el schema.** Agregar `logo` a `society`, copiar los 4 PNG a `public/images/miembros/logos/`, cargar el `logo` de Argentina, Brasil y Chile, y correr `tinacms build`. El sitio sigue igual porque nadie lee el campo todavía.
2. **Logos en `/miembros`.** Sumar `logo` a `SocietyModel` y a `miembros.astro`, y mostrarlo en las filas (desde `md`) y en `SocietyCard`. Verificar a 390 y 1440 px.
3. **Estados Unidos en el mapa.** Agregar `us` a `SOCIETY_COUNTRIES`, a `translateTerm`, su silueta en `america-map.json` (misma proyección que el resto) y su pin. Verificar que el mapa no se desplace.
4. **ASN.** Crear el JSON de la sociedad. Verificar que aparece en la lista, en el filtro de país y resaltada en el mapa.
5. **Extraer la franja.** Mover `AllyTile` y el marquee a `shared/AllyMarquee.tsx`; `AboutTransparency` lo usa igual que hoy. Sin cambios visibles.
6. **Mover las alianzas a la Home.** Agregar `allies` a `home` (schema y contenido con los 5 nombres), crear `HomeAllies.tsx` y montarlo al final de `index.astro`. Quitar `allies` de `about` (schema, contenido y `AboutTransparency`). Correr `tinacms build` y `npm run build`.

## Criterios de aceptación

- [ ] `/admin` muestra el campo "Logo" en cada sociedad miembro.
- [ ] Desde `md`, las filas de Argentina, Brasil, Chile y la ASN en `/miembros` muestran su logo, y la de Bolivia no muestra caja.
- [ ] A 390 px, al tocar una sociedad con logo, la tarjeta muestra el logo sobre fondo claro.
- [ ] La ASN aparece en el listado con el nombre "Sociedad Americana de Nutrición" en `/miembros` y "American Society for Nutrition" en `/en/miembros`.
- [ ] El filtro de país ofrece "Estados Unidos" (ES/PT) y "United States" (EN).
- [ ] Al pasar el mouse o tocar la ASN, Estados Unidos se resalta en el mapa y su pin queda dentro de su silueta.
- [ ] Las siluetas de Argentina, Bolivia, Brasil y Chile siguen en el mismo lugar que antes.
- [ ] La Home termina con la franja "Alianzas" (después de "Mantente informado"), con 5 tiles: FINUT, RIN22, Instituto Dr. Figueredo (Paraguay), Red San Marcos y UNIFE.
- [ ] La franja se ve en `/`, `/en` y `/pt` con el título y el texto traducidos.
- [ ] `/nosotros` ya no muestra la franja de alianzas, y "Documentos oficiales" se ve igual que antes.
- [ ] Subir un logo a una alianza desde `/admin` cambia esa tile de texto con borde punteado a logo con borde sólido.
- [ ] `npm run build` termina sin errores.
- [ ] Ningún archivo nuevo de `src/` contiene hex ni comentarios que expliquen *qué* hace el código.

## Decisiones tomadas y descartadas

- **Sí:** mover las alianzas a la Home y quitarlas de Nosotros. Así se acordó en la reunión, y tenerlas en dos lugares duplicaría la edición en el CMS.
- **Sí:** publicar las alianzas solo con nombre. El sitio está en `staging`, y la tile sin logo ya existe.
- **No:** usar logos bajados de los sitios de cada institución. El Word dice que hay que pedir autorización.
- **Sí:** la ASN entra como sociedad miembro con `countryCode: "us"`, porque las notas la nombran junto a las sociedades de Argentina, Brasil y Chile.
- **No:** una colección aparte para federaciones o sociedades internacionales. Con una sola, no se justifica.
- **Sí:** logos de sociedades en PNG, sin convertir a WebP. Pesan menos de 60 KB y necesitan transparencia.
- **Sí:** el logo en la fila del directorio solo desde `md`. A 390 px la fila no tiene espacio sin cortar el nombre.
- **Sí:** extraer `AllyMarquee` a `shared/` en vez de copiarlo.
- **Sí:** calcar la silueta de EE. UU. de `mapa-america.webp` con un script local (watershed sobre las fronteras del mapa base, contorno simplificado). La fuente de las otras siluetas no está en el repo, y así calza exacto con la imagen de fondo. El *panhandle* de Alaska queda fuera: en el mapa son casi solo líneas.
- **No:** descargar Natural Earth. Pedía bajar un archivo externo y ajustar la proyección a mano.
- **No:** `bandera-us.png`. Las banderas de `public/images/miembros/` no se usan en ningún archivo de `src/`.
- **No:** agrupar las alianzas por tipo como en el Word. Con 5 ítems, una sola franja alcanza.
- **Definición rápida:** esta spec se escribió completa sin preguntas ni confirmación por sección, a pedido del usuario ("también guarda la 13"). Los nombres de archivo, las posiciones y los textos de la franja los asumió Claude.

## Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| La silueta de EE. UU. no coincide con la proyección de `mapa-america.webp`. | Sacar el path de la misma fuente que las otras siluetas. Si no calza, ajustar con el pin como referencia y verificar a 1440 px antes del commit. |
| El logo de la SAN mide 131×57 px y se ve pixelado. | Mostrarlo a no más de 40 px de alto. Pedir al cliente una versión en SVG o en mayor resolución. |
| El logo de la SBAN es muy ancho (457×46) y queda diminuto en la caja. | `object-contain` con ancho máximo de 96 px. Si no se lee, ensanchar la caja solo para logos apaisados. |
| El cambio de schema (`allies` de `about` a `home`) rompe el build en TinaCloud hasta que reindexe `staging`. | Mismo procedimiento que en la SPEC 12: push del schema y esperar el reindexado antes del build. |
| Se publica el nombre de una institución que no autorizó el vínculo. | Solo en `staging`. Antes de pasar a `main`, confirmar con Maribel la lista final. |

## Lo que **no** entra en esta spec

- Logos de las alianzas (pendientes de autorización).
- Logo de la Sociedad Boliviana de Nutrición.
- Sociedades o federaciones nuevas, salvo la ASN.
- Agrupación de las alianzas por tipo.
- Logos de sociedades fuera de `/miembros`.
- Rediseño del mapa o de los filtros.
- Documentos oficiales y proceso de afiliación.
