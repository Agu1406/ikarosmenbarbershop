# DESIGN.md: Ikaro Men's Barber

Reglas visuales y de copy para no desviarnos. Los datos del negocio viven en `src/lib/data.ts`.

## Idea

Barbería de oficio en Las Rozas. La web se parece a su carta: tipografía seria, mucho aire, fotos reales y precios claros. Nada que parezca plantilla.

## Color

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#182c48` | Fondo principal |
| `--ink-soft` | `#121212` | Franjas oscuras, botón primario (texto) |
| `--brass` | `#c5a059` | Acento, botón primario, filetes (5,7:1 sobre `--ink`) |
| `--brass-bright` | `#d4b06e` | Hover, foco |
| `--brass-ink` | `#7a5f2c` | Latón sobre crema (4,7:1) |
| `--brass-dim` | `#8f7340` | Solo decorativo. No usar para texto |
| `--cream` | `#eae4d8` | Texto sobre oscuro, fondo de la carta |
| `--cream-muted` | `#b7b0a3` | Texto secundario sobre oscuro |

Ritmo de fondos: hero azul, carta en crema, barbería azul, José y opiniones en carbón y azul, contacto azul.

## Tipografía

- Display: Cormorant Garamond (600/700), solo desde 24 px. Sin cursiva.
- Cuerpo: Manrope (400 a 800). Autoalojadas con Fontsource (licencia OFL). No cargar Google Fonts.

## Composición

- Hero con el nombre de la marca dominando. Móvil: medio a sangre. El copy va centrado en vertical dentro del hero; no se ancla al borde inferior. Escritorio: texto a la izquierda y la imagen o vídeo a la derecha, a altura completa y pegado al borde (ancho máximo 44vw para no ampliar demasiado un vídeo de 526x702).
- CTA principal con flecha diagonal. Titulares de sección de hasta 4,5rem. Filete de 2,5rem antes del sobretítulo.
- Preguntas frecuentes (`Faq.astro`): las respuestas salen de `data.ts`, no se escriben precios a mano.
- Productos STMNT: carta en `#productos` (venta solo en el local). Datos en `src/data/stmnt.json` (se regenera con `node scripts/import-stmnt.mjs`). Cada grupo lleva la foto de campaña que le corresponde, a ancho de sección. Las caras son de la campaña de STMNT, no del equipo de Ikaro. El inglés de campaña se sustituye con `node scripts/stmnt-banners.mjs` (versión ancha y versión alta para móvil, para que el texto no se encoja). Paleta de Ikaro, no la de STMNT.
- Sin tarjetas en el primer viewport. Sin tres cajas con icono en fila.
- Servicios como carta: nombre, línea de puntos, precio, duración. Un icono Phosphor por grupo (4), en línea desde el build, nunca desde una API.
- Opiniones como citas con filete superior, no como tarjetas.
- Espaciado: solo la escala `--s1` a `--s8`.
- Radio de borde: 2 px.

## CTAs móviles (estándar)

Patrón compartido entre webs (mismas medidas que Cerrajería/Getafe). Aquí el primario es **Reservar** (Booksy) y el secundario **Llamar**.

1. Cabecera móvil: CTA primario + botón texto «Menú» (borde, 44 px; no icono ☰). El drawer solo lista enlaces; no duplica los CTAs.
2. Barra inferior 50/50 (`.sticky-cta`): primario + secundario. Siempre visible en móvil desde el primer pintado. Oculta desde **640 px**. Altura de barra ~**104 px**, botones en columna con icono Phosphor **32 px** (`calendar-blank` / `phone`) + label **16 px** / weight **700**, `min-height` del botón ~**5.5 rem**, gap fino entre mitades. Colores de **esta** paleta (`.btn-primary` / `.btn`).
3. Si hay banner de cookies: ambos viven en un `.bottom-dock` en columna. La barra CTA queda **por encima del banner en el eje vertical** (no solapada por z-index). Al aceptar o rechazar cookies, el banner sale del flujo (`display: none`) y el CTA baja al borde inferior. Altura del dock → `--bottom-dock-h` para el `padding-bottom` del body.
4. Sin FABs circulares. Reservar / `tel:` usable sin depender de un FAB.

## Referencias (Design DNA)

El perfil medido de Premium Barbershop, Heritage, Barber & Co y Louivver está en `design/references.dna.json`. Se usó para estructura, escala y composición. No se adoptan sus colores (tres de cuatro son negro con dorado) ni su dimensión de efectos. Para repetir la captura: `node scripts/dna-capture.mjs <carpeta> <urls>`. Las capturas de terceros no se guardan en el repo.

## Prohibido (patrones de web hecha con IA)

Degradados decorativos (también en texto), glassmorphism, sombras difusas, emojis, iconos genéricos en cajas, bento, badges sobre el titular, haz de luz que sigue al cursor, orbes, rejillas de puntos, destellos, grano sobre degradado, guiones largos en el copy, fórmulas "no es X, es Y", reseñas o cifras inventadas, imágenes generadas por IA presentadas como el local.

Excepción acordada: el único degradado permitido es la capa de legibilidad del hero en móvil (`.hero-scrim`), que es funcional.

## De-slop (adaptado)

Consejos de «quitar slop» de landing genérica, traducidos a esta barbería. Donde choquen con paleta, CTAs móviles, SEO local o a11y, gana este `DESIGN.md`.

| Consejo | En Ikaro |
|---|---|
| 1 Sin etiqueta diminuta | Nada de badge o pill IA sobre el `h1`. Los eyebrows de sección (filete + kicker) se quedan. En el hero, la ubicación va en frase normal (`.hero-place`), no en mayúsculas rastreadas. El sobretítulo de temporada sí puede usar eyebrow. |
| 2 Sin cursiva | Cormorant sin itálica. |
| 3 Fuente de marca | Cormorant Garamond + Manrope. |
| 4 Decir qué se hace | Cortes, barba, Las Rozas. Sin jerga de startup. |
| 5 Más grande | El `h1` del hero ya domina. No inflar más sin mirar el viewport. |
| 6 Nada de beige SaaS | `--cream` es la carta de marca, no un fondo plantilla. |
| 7 Una foto grande | Hero a sangre: vídeo o póster del local. |
| 8 Un botón que dice la acción | Primario: reservar (Booksy). Secundario Llamar y barra móvil se quedan. |
| 9 Tres enlaces | No. El menú es `NAV` (servicios, local, contacto). |
| 10 El nombre | `h1` Ikaro Men's Barber. |
| 11 Sin cifras inventadas | `RATINGS` solo de fichas reales. Sin `aggregateRating`. |
| 12 Romper tarjetas gemelas | Carta de servicios, citas de opinión, lista STMNT. |
| 13 Precios delante | Sección Servicios, IVA incluido. |
| 14 Cortar relleno | Frases cortas. No recortar FAQ ni legales citables. |
| 15 Reseñas reales | `REVIEWS` copiadas de Google y Booksy. No editar el texto original. |

No aplicar literal: menú a 3 enlaces, un solo CTA, cambiar la crema, ni recortar la carta de precios.

## Temporada de fiestas

Del 1 de diciembre al 6 de enero (Europe/Madrid) la web pone `data-season="navidad"`: paleta pino + oro + acento granate (no rojo dominante), cinta diagonal granate/oro en cabecera y pie, estrella, copos SVG (ocultos con `prefers-reduced-motion`), sobretítulo del hero y nota de regalo en productos. Textos en `SEASON_COPY`. Sin franja bajo la cabecera, orbes, luces, ofertas inventadas ni cierres inventados. Vista previa: `?season=navidad` / `?season=off`.

## Movimiento (nivel medio)

Permitido, y nada más:
- Entrada del hero (0,7 s), línea de latón que se dibuja y zoom lento del fondo (20 s).
- Vídeo de fondo del hero y de La barbería, siempre con botón de pausa, sin arrancar con `prefers-reduced-motion` ni con Save-Data, y con el de La barbería sin descargar hasta acercarse.
- Entrada sutil al scroll (opacidad y 12 px, una vez) en cabeceras, grupos de la carta y reseñas. Solo se oculta lo que está bajo la pantalla al cargar; sin JS o con reduced-motion todo se ve (`src/scripts/reveal.ts`).
- Scroll-spy en el menú (`aria-current`), subrayado que crece en los enlaces, precio que se resalta al pasar por una fila de la carta.
- Todo se desactiva con `prefers-reduced-motion`. No usar GSAP, Lenis ni Three.js.

## Medios

Los vídeos de `public/media/` y su póster (`src/assets/media/hero-poster.webp`, extraído con `node scripts/extract-poster.mjs`) son del local actual; `MEDIA.provisional` en `src/lib/data.ts` está en `false` (permiso de imagen del titular confirmado). Fotos still opcionales en `src/assets/photos/` tienen prioridad sobre el vídeo.

## Accesibilidad

- Contraste AA como mínimo; objetivos táctiles de 44 px; foco visible de 3 px.
- Skip link, `lang="es"`, un solo `h1`, enlaces externos con aviso "se abre en nueva pestaña".
- Todo contenido tiene alternativa por teclado.

## Marca y favicon (proceso estándar, estilo de esta web)

El **proceso** (SVG 64×64 → `public/favicon.svg` → layout/cabecera) es el mismo entre webs. Los **colores, la letra y la forma** salen solo de **este** `DESIGN.md`; no copiar la paleta ni el monograma de otra web.

1. Tomar 2 colores de **esta** paleta (fondo de marca + acento). Aquí: `--ink` `#182c48` + `--brass` `#c5a059`.
2. Dibujar monograma o marca geométrica en SVG 64×64 (una letra o símbolo; sin foto, sin IA como logo). Aquí: «I» en `public/favicon.svg`.
3. Enlazar el SVG en el layout (`rel="icon" type="image/svg+xml"`).
4. Cabecera: tipografía de marca ± el mismo SVG. No raster de terceros salvo marca oficial del cliente.
5. No Lucide ni emoji como logo.

## Fotos

Dejar las fotos reales en `src/assets/photos/` con estos nombres (jpg, png o webp). Se optimizan solas y aparecen sin tocar código. Revisar el texto alternativo en `PHOTO_ALT` de `src/lib/data.ts`.

| Archivo | Dónde sale | Formato recomendado |
|---|---|---|
| `hero` | Fondo del hero | Horizontal, 2400 px de ancho |
| `about` | Sección La barbería | Vertical 4:5 |
| `jose` | Sección José | Vertical 4:5 |
| `trabajo-1`, `trabajo-2`... | Galería | Cualquiera, mínimo 1200 px |
| `src/assets/stmnt/*.jpg` | Carta STMNT | Banners de campaña de la marca (autorizados). Las caras no son el equipo |

## Copy

Español de España, frases cortas y concretas, tuteo. Nombrar siempre el sitio (Las Rozas) y los servicios reales. Sin superlativos que no se puedan comprobar.
