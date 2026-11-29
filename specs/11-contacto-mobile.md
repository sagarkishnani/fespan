# SPEC 11 — Contacto mobile

> **Estado:** Approved · **Depende de:** SPEC 00, SPEC 01, rama `fix/pendientes-specs-mobile` · **Fecha:** 2026-11-29
> **Objetivo:** llevar Contacto (`/contacto`) al diseño mobile, con el hero oscuro de texto blanco, los canales antes del formulario, el envío a todo el ancho y el mapa compacto por debajo de `md`.

## Alcance

**Entra:**

1. **Hero, por debajo de `md`.**
   - 320 px bajo el header (`h-[384px]`, header incluido). El texto se apoya abajo, con `pb-7`.
   - Foto a todo el ancho, con opacidad 1, sin espejo y en `object-[30%_50%]`. El espejo (`-scale-x-100`) queda desde `md`.
   - El degradado claro de hoy se cambia por `bg-hero-contact-scrim-mobile` (degradado nuevo). Desde `md`, `bg-hero-contact-scrim` como hoy.
   - El título va en blanco con `display-xl`, que mide 44 px a 390. El subtítulo va en `body-md` y `text-white/90`, a 12 px del título (`mt-3`).
2. **Orden, por debajo de `lg`.** Primero los canales, después el formulario y al final el mapa, también en el DOM. Desde `lg`, las dos columnas de hoy (formulario a la izquierda, canales a la derecha).
3. **Canales, por debajo de `md`.**
   - La sección empieza 24 px bajo el hero (`pt-6`) y las tarjetas quedan a 10 px entre sí (`gap-2.5`).
   - Cada tarjeta tiene `p-[18px]`, radio de 24 (`rounded-2xl`) y 16 px entre el ícono y el texto (`gap-4`).
   - El ícono va en una caja de 52 px con radio de 14, y el svg mide 22 px.
   - El título va en `body-base font-medium`. El texto va en `body-sm`, a 4 px del título (`mt-1`).
   - Sin el `hover:translate-x-1` por debajo de `md`.
4. **Formulario, por debajo de `md`.**
   - Queda a 32 px de los canales.
   - El contenedor tiene `px-5 py-6` y radio de 24 (`rounded-2xl`).
   - El título "Completa tu información" queda a 20 px del primer campo (`mb-5`).
   - Los campos van a 16 px entre sí; hoy están a 14.
   - "Enviar mensaje" va a todo el ancho y mide 52 px de alto. Desde `md`, ancho automático y 56 px, como hoy.
5. **Mapa, por debajo de `md`.** 32 px arriba y 64 abajo (`pt-8 pb-16`), 300 px de alto y radio de 24.

**No entra:**

- Tablet y desktop: desde `md`, todo queda como hoy.
- Cambios en el schema de Tina, en el contenido, en `ui.ts` o en los campos del formulario.
- La distancia entre la etiqueta y el campo (8 px en la referencia, 10 hoy) y el resto de `fieldClasses`.
- El logo horizontal del header y del footer: falta el archivo y va en otra spec.

## Modelo de datos

No hay datos nuevos. Solo se suma un degradado en `tailwind.config.mjs`:

```js
'hero-contact-scrim-mobile': 'linear-gradient(0deg, rgba(14,35,39,.85) 0%, rgba(14,35,39,.3) 60%, rgba(14,35,39,0) 100%)',
```

## Plan de implementación

1. **Línea base.** Con `build:local` y `preview`, capturar `/contacto/` en ES, EN y PT, en 320, 390, 768, 1024, 1280 y 1536 px. Sin commit; el script queda fuera del repo.
2. **Hero.** Sumar el degradado al config y, en `ContactHero.tsx`, las clases del alcance con prefijos `md:`.
3. **Orden y canales.** En `contacto.astro`, `ContactChannels` antes del formulario, con `lg:col-start-2 lg:row-start-1` en los canales y `lg:col-start-1 lg:row-start-1` en el formulario, y el espaciado de la sección y del contenedor del formulario. En `ContactChannels.tsx`, las medidas de la tarjeta por debajo de `md`.
4. **Formulario.** En `DynamicFormReact.tsx`: `mb-5 md:mb-8` en el título, 16 px entre campos en mobile y `ContactSubmitButton` con `w-full md:w-auto h-[52px] md:h-14`.
5. **Mapa.** En `contacto.astro`: `pt-8 pb-16 md:pt-0 md:pb-20`, `h-[300px] md:h-[360px]` y `rounded-2xl md:rounded-4xl`.
6. **Verificación.** Repetir las capturas del paso 1, enviar el formulario de prueba en local y correr `typecheck`, `build:local` y `check:standard`.

Cada paso de código deja el sitio funcionando y lleva su propio commit.

## Criterios de aceptación

- [x] En 390 px, el hero mide 320 px bajo el header, con la foto sin espejo, el degradado oscuro, el título blanco de 44 px y el subtítulo de 16 px a 12 px del título.
- [x] En 390 px, el orden es: canales, formulario y mapa.
- [x] En 390 px, las tarjetas de canal tienen 18 px de padding, radio de 24, ícono de 52 px y quedan a 10 px entre sí.
- [x] Teléfono y correo siguen siendo enlaces `tel:` y `mailto:`.
- [x] En 390 px, el formulario empieza 32 px bajo los canales, tiene `px-5 py-6` y sus campos quedan a 16 px entre sí.
- [x] En 390 px, "Enviar mensaje" ocupa todo el ancho del formulario y mide 52 px.
- [x] En 390 px, el mapa mide 300 px, tiene radio de 24 y quedan 64 px hasta el footer.
- [ ] Enviar con campos vacíos muestra los errores de validación, y un envío válido en local muestra la pantalla de éxito. *Los errores sí aparecen. El envío válido no se pudo probar: en local se corta con "Verificación de seguridad no disponible" porque no hay clave de Turnstile. Hay que probarlo en el preview.*
- [x] Entre 768 y 1023 px, los canales van antes del formulario; el resto es igual a la línea base.
- [x] Desde 1024 px, la página es igual a la línea base.
- [x] Con `Tab`, el foco recorre los canales y después el formulario, en el mismo orden en que se ven.
- [x] Sin scroll horizontal en 320, 360, 390, 768, 1024, 1280 y 1536 px.
- [x] Textos traducidos en `/en/` y `/pt/`, y título, subtítulo, imagen y canales editables en `/admin`.
- [x] `typecheck`, `build:local` y `check:standard` pasan, sin hex nuevos en `src/` y sin dependencias nuevas.

## Decisiones tomadas y descartadas

- **Sí: depender de `fix/pendientes-specs-mobile`.** Esa rama cambia la misma línea de `contacto.astro` (`grid-cols-[minmax(0,1fr)]`, scroll en 320 px). Se mergea antes para no tener conflicto.
- **Sí: canales antes del formulario en el DOM, y columnas fijadas con `lg:col-start-*` desde `lg`.** Así el orden de foco coincide con el visual en todos los tamaños.
- **No: `order-first`.** Cambia solo el orden visual: con `Tab`, el foco iba al formulario antes que a los canales que se ven arriba.
- **Sí: tablet (`md`–`lg`) con los canales arriba, como en mobile.** Es una sola columna; dejar el formulario arriba solo movía el desfase de foco a tablet.
- **Sí: `text-white/90` en el subtítulo.** Va sobre el scrim oscuro de la foto, que es una de las excepciones del CLAUDE.md.
- **Sí: radio de 24 en lugar de 20 (`rounded-2xl`),** como en las specs 07 a 10.
- **Sí: cambiar `ContactSubmitButton` para todos los formularios.** Hoy solo existe `contacto`. Cualquier formulario nuevo saldría igual en mobile.
- **No: un degradado reutilizado.** `video-scrim-mobile` tiene otras opacidades (.9 / .45 / .2), y la referencia del hero termina en transparente.
- **No: tocar `fieldClasses`.** La diferencia es de 2 px en la etiqueta y afectaría a todos los campos.

## Riesgos identificados

| Riesgo | Mitigación |
|---|---|
| El CSS por formulario (`df-grid-*`, `max-width: 768px`) pisa el gap de 16 px. | El gap se cambia en ese mismo bloque `<style>` y se mide en 390 px. |
| En desktop, con `Tab`, el foco pasa por los canales (derecha) antes que por el formulario (izquierda). | Son 2 enlaces; se acepta a cambio de que mobile y tablet tengan el orden correcto. |

## Lo que **no** entra en esta spec

- Tablet y desktop de Contacto.
- El logo horizontal.
- Cambios en los campos, en `fieldClasses` o en el contenido.
