# WBF Website

Sitio web de **Watson, Bertram & Fell Architecture Practice**: portafolio de arquitectura con mucho
peso visual (fotografía de proyectos), movimiento cuidado, alto rendimiento y un CMS muy sencillo
para el cliente.

**Datos:** la integración con Sanity se hará **al final del proyecto**. Hoy todo sale de archivos
locales en `content/` y el sitio funciona sin ninguna variable de entorno.

## Estado del proyecto

**Secciones del Homepage terminadas:**

- Hero, con video de fondo (`HeroMedia`; ver «Video del hero»).
- «Introducing The Practice» (`IntroPractice`), con image trail que responde a la velocidad del cursor
  (`ImageTrail`).
- «Projects» (`FeaturedProjects`): grid con hover reveal de 3 imágenes (`HoverReveal`).
- Botón «View All Projects» (`ui/FullWidthLink`).
- «Latest News» (`LatestNews`): carrusel infinito con Embla. Sus noticias son placeholder y las
  tarjetas no enlazan hasta que exista el blog.
- «Contact» (`ContactSection`, reutilizable en `/contact`): panel `rust` con formulario de etiquetas
  flotantes y foto a sangre. El envío solo valida y registra en consola.
- Footer global (`layout/Footer`): textura de piedra con el monograma WB&F, navegación, redes y
  contacto; apilado por debajo de 1280px.
- Menú drawer (`layout/SideDrawer`): panel lateral `pine` que abre el `MenuButton`, que se convierte en una X.
  Una línea de tiempo de GSAP; ver «Menú drawer».
- Loader de pantalla completa (`layout/SiteLoader`): solo en la primera carga de la sesión; ver «Loader».

**Pendientes:**

- Página completa del blog.
- Conectar el envío del formulario de contacto a un servicio de email (TODO en
  `lib/contact/actions.ts`).
- Usar `ContactSection` en `/contact` (con `heading="h1"`); hoy esa página tiene un diseño provisional.
- Contenido real de `/careers` y `/privacy` (hoy son páginas provisionales), con la política de
  privacidad que enlaza el formulario.
- Filtros de categorías en «Projects» (`CategoryFilter` ya tiene el estado).
- Campo `hero.video` en el schema de Sanity (hoy solo existe en `lib/data/types.ts` y `content/homePage.ts`).
- Resto de secciones y páginas.
- Integración con Sanity, al final del proyecto.
- Licencia web de Ashcroft, antes del lanzamiento.

Las secciones se construyen una por una con su diseño de Figma, sin placeholders. Las animaciones y
efectos de hover/cursor se definen sección por sección: no añadirlos sin que se pidan.

## Diseño de referencia

**Diseño:** Figma `Lucky-Mob-Studio-Master` (`b7gxQgO1mS50uozUfTLmKm`); el hero es el nodo `87:3`,
sobre un frame de 1920×1080; «Introducing The Practice» es el nodo `91:38` (1920×774), «Projects» el
`111:7` (1920×1586), «Latest News» el `126:189` (1920×1026), «Contact» el `118:53` (1920×1030) y el
footer el `129:24` (1920×686) y el drawer del menú el `131:115` (548×1080). El código de Figma es solo referencia visual: traducirlo a layout
fluido, sin posiciones absolutas en píxeles.

**Idiomas:** el sitio público está en inglés; el panel del Studio y la documentación, en español.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 6 en modo strict
- Tailwind CSS 4 (configuración en CSS con `@theme`, sin `tailwind.config`)
- Sanity 7 + `next-sanity`, Studio embebido en `/studio` (preparado, aún sin conectar)
- GSAP + `@gsap/react`, Lenis; Embla (`embla-carousel-react`) para carruseles
- zod (`zod/mini`) para validar formularios: el mismo esquema en el navegador y en el servidor
- `next/image` con el optimizador de Next (AVIF/WebP); `next/font`
- ESLint 9, Prettier, pnpm. Node ≥ 22.21

No subir TypeScript a 7 ni ESLint a 10 hasta que `typescript-eslint` y `eslint-config-next` los
admitan.

Las versiones de Next y Sanity son recientes: antes de usar una API, consultar la documentación
instalada (`node_modules/next/dist/docs/`) o los tipos del paquete.

## Comandos

| Comando                     | Qué hace                                                                |
| --------------------------- | ----------------------------------------------------------------------- |
| `pnpm dev`                  | Desarrollo en http://localhost:3000 (Studio en `/studio`)               |
| `pnpm build` / `pnpm start` | Build y servidor de producción                                          |
| `pnpm lint`                 | ESLint, sin warnings permitidos                                         |
| `pnpm typecheck`            | Tipos de rutas + `tsc`                                                  |
| `pnpm format`               | Prettier                                                                |
| `pnpm images`               | Regenera dimensiones y LQIP tras cambiar fotos en `public/images`       |
| `pnpm typegen`              | Regenera los tipos de Sanity; correr tras cambiar schemas o queries     |
| `pnpm seed`                 | Solo al conectar Sanity: sube `content/` (requiere `pnpm sanity login`) |
| `pnpm seed --replace`       | Igual, sobrescribiendo los documentos                                   |

## Estructura

```
src/
  app/
    (site)/          root layout del sitio: /, /projects, /projects/[slug], /about, /contact
    studio/          root layout propio con Sanity Studio
    api/revalidate/  webhook de Sanity (responde 503 sin CMS)
    api/draft-mode/  vista previa de Sanity (503 sin CMS)
  components/
    layout/          Footer (usa las imágenes de assets/), SideDrawer, Container, MenuButton, MenuProvider, PreviewMode
    ui/              componentes base reutilizables
    sections/        secciones de página (home/Hero, IntroPractice, FeaturedProjects, LatestNews;
                     ContactSection, con sus campos en sections/contact)
    effects/         efectos interactivos aislados (ImageTrail, HoverReveal)
  lib/
    data/            ÚNICA fuente de datos de la UI: funciones y tipos
    contact/         esquema zod y Server Action del formulario de contacto
    sanity/          cliente, queries, fetch, tipos e imágenes de Sanity (en espera)
    motion/          GSAP, Lenis, tokens de movimiento, reduced motion
  assets/            imágenes de diseño importadas en código (fondo del footer)
  fonts/             tipografías (next/font)
  styles/globals.css design tokens
sanity/
  schemas/           tipos de contenido
  structure.ts       panel del Studio
  presentation.ts    documento ↔ página para la vista previa
  seed/              sube content/ a Sanity
sanity.config.ts     configuración del Studio
content/             contenido local: proyectos, portada, despacho, ajustes
public/images/       fotos de ejemplo
public/videos/hero/  video del hero, ya codificado (ver «Video del hero»)
scripts/             image-manifest.mjs (pnpm images)
projects/            fotografía y video originales (no versionados; el del hero, en projects/hero)
```

La sección del despacho es `/about` para no chocar con `/studio` del CMS.

## Diseño global

- **Tipografías** (`src/fonts/index.ts`): `font-display` = Ashcroft Test Light (títulos; h1–h3 la usan
  por defecto) y `font-sans` = Google Sans (todo lo demás). Ashcroft es la versión de prueba: falta
  la licencia y le faltan glifos de puntuación.
- **Color:** además de la base oscura, `cream` (texto sobre fotos y fondos claros) y `butter`
  (botón de menú). Las secciones claras usan fondo `paper` (distinto de `cream`) y texto `rust`.
  La sección de proyectos usa fondo `forest` y el enlace a todo lo ancho, `pine`. «Contact» usa
  `rust` con `ember` (etiquetas y líneas del formulario). Todo el texto del footer es `ink`.
- **Ajuste óptico de Ashcroft:** Figma la dibuja algo más abajo que el navegador dentro de su línea.
  En textos grandes, comparar con el diseño y compensar con `top` en `em` (ver `FeaturedProjects`,
  `ProjectCard` y `ContactSection`).
- **Sin navbar.** Solo `MenuButton`, fijo arriba a la derecha en todas las páginas, que abre
  `SideDrawer` (estado en `useMenu()`). Los enlaces salen de `getNavigation()`, la misma lista del
  footer. Las páginas sin hero usan `pt-page-top` para no quedar bajo el botón.
- Medidas fluidas como tokens con `clamp()` en `globals.css`.

## Modelo de contenido

- **project**: `title`, `slug`, `category` (slug de `content/categories.ts`), `year`, `location`,
  `cover`, `gallery[]`, `thumbnail` (tarjeta), `hoverImages` (exactamente 3), `description` (portable
  text), `featured`, `orderRank` (orden manual por arrastre).
- **Categorías** (lista cerrada): `conversion`, `new-houses`, `restorations-extensions`, `hotels`.
- **Post** (noticia): `slug`, `title`, `date` (AAAA-MM-DD), `tags[]`, `cover`, `excerpt`. Solo existe
  como tipo y contenido placeholder (`content/posts.ts`); el schema de Sanity se creará con el blog.
- **homePage** (documento único): `hero.heroImage`, `hero.video` (opcional: `sources[]` con `src`, `type` y `media`, y `poster`) y `hero.heroProject` (referencia a `project`; de
  ahí salen ubicación, nombre y enlace del pie de foto), `intro.label` e `intro.paragraphs[]`, y `contactImage` (foto de la sección de contacto).
- **aboutPage** (documento único): `title`, `intro`, `image`, `body`.
- **siteSettings** (documento único): `tagline`, `contactEmail` (pie y sección de contacto),
  `careersUrl`, `phone` (como se muestra), `phoneLink` (+441225337273, para `tel:`), `address` (una
  línea), `instagramUrl`, `linkedinUrl`, `seoTitle`, `seoDescription`, `ogImage`.
- Tipos auxiliares: `imageWithAlt` (imagen con hotspot y `alt` obligatorio) y `richText`.

Para el cliente, el panel tiene solo cuatro secciones: Página de inicio, Proyectos, Página del
despacho y Ajustes del sitio. Cada campo nuevo lleva `title` y `description` en español.

## Datos

```
content/*.ts  →  src/lib/data/  →  páginas y componentes
```

- `src/lib/data/index.ts`: `getProjects({ featured })`, `getProjectBySlug(slug)`, `getHomePage()`,
  `getAboutPage()`, `getSiteSettings()`, `getNavigation()` (`content/navigation.ts`: menú y pie),
  `getProjectImages()`, `getCategories()`,
  `getLatestPosts(limit)` (más recientes primero). Son async para que conectar Sanity no cambie su
  firma.
- `src/lib/data/types.ts` replica los schemas campo a campo: si cambia uno, cambia el otro.
- Las imágenes son `ImageAsset`: `src`, `width`, `height`, `alt`, `lqip?` y `focalPoint` (0–1, el
  hotspot), que se usa como `object-position`.
- En `content/` se crean con `image(src, alt, focalPoint)`; dimensiones y LQIP salen de
  `pnpm images`.
- `cleanText` (`lib/data/text.ts`) envuelve los textos que vayan a un `href` o a metadata. Con datos
  locales no hace nada; en la vista previa de Sanity quita las marcas invisibles.

### Al conectar Sanity (final del proyecto)

1. Reimplementar `lib/data/index.ts` sobre `lib/sanity/`, devolviendo los tipos de
   `lib/data/types.ts`. `lib/sanity/data.ts` y `queries.ts` son el punto de partida, pero devuelven
   formas anteriores (`SiteImage`, portada sin `hero`, proyecto sin `orderRank`): hay que
   adaptarlas.
2. En `next.config.ts`, activar el loader del CDN de Sanity (`lib/sanity/image-loader.ts`).
3. Rellenar `.env.local` (ver `.env.example`) y ejecutar `pnpm seed`.
4. Webhook a `/api/revalidate`, proyección `{_type}`, filtro
   `_type in ["project","homePage","aboutPage","siteSettings"]`. La caché usa un tag por tipo de
   documento (`lib/sanity/tags.ts`).

## Reglas

- Toda animación usa GSAP vía `useGSAP` con cleanup correcto; nada de CSS transitions para
  animaciones complejas.
- Las animaciones solo usan `transform` y `opacity`. Excepciones: `ImageTrail` anima además `filter`
  (blur) y el loader `clip-path` (revelado del monograma y telón), porque son parte del efecto pedido. Los carruseles los mueve Embla, no GSAP; con reduced
  motion las flechas saltan sin desplazamiento.
- Toda interacción de hover tiene una alternativa para touch. Excepción: los efectos puramente
  decorativos (`ImageTrail`, `HoverReveal`) no se montan en táctil.
- Los nombres de proyecto siempre usan font-display (Ashcroft) en mayúsculas, mediante el componente
  ProjectTitle. El espaciado entre letras lo decide quien lo usa (`tracking-project` en textos
  pequeños; las tarjetas van sin él, como en Figma).
- Respetar siempre `prefers-reduced-motion`.
- Los efectos interactivos viven en `components/effects/` como componentes aislados y reutilizables
  que reciben imágenes con sus dimensiones reales (`ImageAsset`).
- Los datos siempre pasan por `lib/data/`; hoy la fuente es local y al final del proyecto se
  conectará a Sanity. Páginas y componentes nunca importan de `content/`, de `lib/sanity/` ni del
  cliente de Sanity (ESLint lo impide).
- Mobile first y accesible: focus visible, `alt` en imágenes, HTML semántico, áreas táctiles de al
  menos 44 px.

## Convenciones de código

- Server Components por defecto; `'use client'` solo donde haga falta interacción o APIs del
  navegador.
- Identificadores en inglés; comentarios en español, solo para explicar el porqué.
- Componentes en `PascalCase.tsx` con export con nombre. Import absoluto `@/…` dentro de `src/`;
  relativo en `sanity/` (lo carga también el CLI de Sanity).
- Estilos con utilidades de Tailwind y los tokens de `globals.css`; sin colores ni curvas sueltos.
- GSAP se importa siempre desde `@/lib/motion/gsap`. Animaciones dentro de
  `gsap.matchMedia().add(media.motionOk, …)`. Si el efecto ni siquiera debe montarse (depende del
  puntero), usar `useMediaQuery` (`lib/motion`), como `ImageTrail`.
- Imágenes siempre con `ContentImage` (o `next/image`) y un `sizes` que refleje el ancho pintado,
  también cuando `object-cover` recorta.

Patrón base para un efecto:

```tsx
'use client'

import { useRef } from 'react'

import { gsap, useGSAP } from '@/lib/motion/gsap'
import { media } from '@/lib/motion/tokens'

export function Example() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(media.motionOk, () => {
        gsap.from(ref.current, { opacity: 0, y: 24 })
      })
    },
    { scope: ref }, // useGSAP revierte todo al desmontar
  )

  return <div ref={ref} />
}
```

## Footer

- La imagen de fondo es `assets/footer-stone.jpg` (3840×1580). Desde 1280px se usa entera con `cover`
  centrado: el monograma queda libre en el centro y el contenido va en las cuatro esquinas.
- Por debajo de 1280px el fondo es `assets/footer-texture.jpg`, la franja izquierda de la misma foto
  (sin monograma): con la foto entera y `cover`, el monograma se colaría en el fondo a partir de
  ~800px y se vería duplicado junto al bloque central, que es un recorte cuadrado con máscara radial.
- Las imágenes llevan `alt=""` y su capa `cream` al 15 % como en Figma. Al cambiar la foto, recortar
  de nuevo la franja: debe terminar antes de donde empieza el monograma (x≈1380 de 3840).

## Menú drawer

- `SideDrawer` (en `(site)/layout.tsx`, dentro de `MenuProvider`) es el único consumidor de `MenuButton`:
  `id="site-menu"`, `role="dialog"`, `aria-modal`. El layout le pasa los datos ya limpios (enlaces,
  redes y contacto de `siteSettings`); los iconos de redes son `public/icons/*-butter.svg` (los del pie,
  `instagram.svg` y `linkedin.svg`, son otros).
- Mide 100% de ancho por debajo de 640px y `clamp(360px, 28.5vw, 600px)` desde ahí. Tamaños y huecos
  verticales siguen a la altura (`svh`) y el texto de los enlaces también al ancho del panel (13cqi);
  si aun así no cabe (móvil horizontal), el panel se desplaza por dentro (`data-lenis-prevent`).
- Animación: una línea de tiempo en pausa para el panel y su contenido (play al abrir, reverse a
  `timeScale(1.3)` al cerrar). El icono del botón tiene la suya, que arranca a la vez: dentro de la
  misma, al cerrar la X empezaría a deshacerse casi medio segundo tarde. Con movimiento reducido:
  fundido de 0.2s y el icono cambia de golpe.
- El panel cerrado es `display: none` (inaccesible a teclado y lectores). Se usa display y no
  `visibility` porque con movimiento reducido la regla global de transiciones retrasa un frame el
  cambio de `visibility` y el foco inicial falla.
- Abierto: Escape, clic fuera, clic en un enlace o cambio de ruta lo cierran; el foco se queda dentro
  (panel + botón), empieza en el primer enlace y vuelve al botón; `lenis.stop()` y `overflow: hidden`
  en el body bloquean la página. `html` lleva `scrollbar-gutter: stable` para que al desaparecer
  su barra nada se mueva.
- El botón se dibuja con tres líneas (no con `menu.svg`) para poder animarlas; miden lo mismo que el SVG.
- En Figma la X del drawer está a 44px del borde derecho y el botón del hero a 49px: se mantiene el
  botón donde está (49px a 1920) para que icono y X coincidan.

## Video del hero

- Original: `projects/hero/wbf_videohero.mp4` (1920×1080, 24 fps, 18 s, con audio). Se genera en
  `public/videos/hero/`, sin audio: `hero-1080.mp4` (H.264, CRF 27, 1920 de ancho), `hero-720.mp4`
  (H.264, CRF 26, 1280), `hero-1080.webm` (AV1, SVT-AV1 CRF 40 preset 6) y `hero-poster.jpg` (primer
  fotograma). Todos con `-preset veryfast -movflags +faststart` los mp4. VP9 salía más grande y peor
  que el H.264 con este material (hay grano); AV1 sí lo mejora.
- `HeroMedia` (client) sirve siempre la foto `heroImage` (imagen LCP) y monta el `<video>` encima solo
  si no hay movimiento reducido ni `saveData`. El video entra con un fundido de 0.6s al empezar a
  reproducirse; si el autoplay se bloquea se queda la foto y el botón ofrece «Play».
- La fuente se elige en JS según `media` (Chrome ignora `media` dentro de `<video>`): <1024px →
  720p; ≥1024px → AV1/WebM y, si no lo soporta, mp4 1080. Al cruzar 1024px se remonta el `<video>`.
  El `type` del WebM lleva el códec completo (`av01.0.08M.08`): con `codecs="av1"` Chrome lo descarta.
- Se pausa fuera del viewport (IntersectionObserver) y vuelve a correr al regresar, salvo que la
  persona lo haya pausado. El botón de pausa (44px, esquina inferior derecha, alineado con el título
  del pie de foto) no existe cuando no hay video.
- La foto de respaldo y el video deberían mostrar la misma escena para que el fundido no salte.

## Loader

- Nodo de referencia: fondo `pine`, monograma WB&F `cream` centrado (`clamp(96px, 8vw, 160px)`) y, 32px
  debajo, una línea `butter` de 1px (máx. 120px) que avanza con el progreso real.
- Archivos: `lib/motion/loaderConfig.ts` (tiempos: `minDuration` 1600 ms y `maxDuration` 4000 ms; normal y
  modo presentación), `layout/SiteLoader.tsx` (client, primer hijo de `MotionProvider` en `(site)/layout.tsx`) y
  `layout/siteLoaderCritical.ts` (CSS crítico y script de `<head>`, seguros para servidor). El loader se
  renderiza en el servidor y se pinta desde el primer fotograma gracias al CSS inline del `<head>`; hasta
  que React hidrata es pine liso.
- Solo la primera carga de la sesión: la clave `wbf:loader` de `sessionStorage` (en try/catch) la fija el
  propio loader al terminar; el script del `<head>` pone `data-loaded` en `<html>` si ya existe y el CSS
  oculta el loader (`display: none`) antes del primer pintado. Navegar dentro del sitio nunca lo vuelve a
  mostrar.
- Progreso real (no simulado): `document.fonts.ready`; la foto del hero cargada (solo en la home); y el
  `canplay` del video si va a reproducirse (`HeroMedia` marca `data-blocked` si el autoplay falla, y
  `data-hero-media` / `data-has-video` son los ganchos que lee el loader). Mínimo 1.6s contados desde el
  primer pintado (la entrada nunca baja de 1.4s) y tope de 4s (`loaderConfig`).
- Garantías del tope: si el JS llega tarde, el CSS añade `data-loader-late` a los 4s (fundido por CSS) y,
  si el loader arranca pasados ~3s, sale con un fundido rápido en vez de la secuencia completa. A los 8s
  `data-loaded` se fuerza pase lo que pase. Con JS desactivado, `loaderNoscriptCss` lo oculta.
- Una sola línea de tiempo GSAP (pausada en el mínimo hasta que todo esté listo). Entrada: monograma con
  `clip-path` de abajo arriba (1.1s `power3.inOut`), luego la línea (0.3s). Salida en la home: el
  monograma viaja con x/y/scale hasta el del hero (`[data-hero-monogram]`, medido con
  `getBoundingClientRect` y re-medido al redimensionar; aterriza a ≤0.05px) y el telón pine sube con
  `clip-path` mientras aparecen los textos del hero (`[data-hero-intro]`, fundido + y 16→0). En otras
  páginas solo sube el telón. Todos los lados de los `clip-path` llevan «%»: sin unidad en alguno, GSAP
  interpola sin ella y el navegador descarta el valor (el revelado saltaría de golpe). El monograma y los textos del hero parten de `opacity: 0` (CSS crítico)
  mientras dura el loader.
- El fondo de `<html>` también es pine mientras el loader está activo (con `scrollbar-gutter: stable` el
  hueco de la barra enseñaría el fondo oscuro de la página) y vuelve al de la página al abrirse el telón.
- Bloqueo: `overflow: hidden` en el body por CSS + `lenis.stop()`; se libera con `lenis.start()` al
  aterrizar. `role="status"` con texto `sr-only` y `aria-busy="true"` en `<main id="main">` mientras
  está activo. El video del hero se reproduce por detrás.
- Movimiento reducido: el monograma aparece sin `clip-path`, mínimo 1.6s y salida con un fundido de 0.4s.

### Modo presentación (demos con el cliente)

Para enseñar el loader completo y varias veces seguidas, sin abrir incógnito. No cambia el modo normal.

- **Activar:** `NEXT_PUBLIC_LOADER_DEMO=true` en `.env.local` (ya está así en local; `.env.local` no se
  sube a git, ver `.gitignore`) y reiniciar `pnpm dev`. Es una variable pública: Next la sustituye al
  compilar, así que con `pnpm build` hay que compilar con ella puesta y en un despliegue se define en
  las variables de entorno del proyecto antes de construir.
- **Desactivar:** quitar la línea de `.env.local` (o ponerla en `false`) y reiniciar `pnpm dev`.
- **Despliegue de revisión (Vercel):** `.env.production` está en git con `NEXT_PUBLIC_LOADER_DEMO=true`, y
  Next lo lee en cada `next build`, así que cada push a `main` sale en modo presentación sin tocar el
  panel de Vercel. **Antes del lanzamiento hay que borrar `.env.production`** (y quitar `!.env.production`
  del `.gitignore`) para que el sitio salga en modo normal. Una variable definida en Vercel, o en la
  terminal, manda sobre el archivo.
- **Qué cambia:** el loader dura 3 s como mínimo (tope de 5 s), sale en **cada** carga de página y no
  escribe `wbf:loader` en `sessionStorage`. La entrada se alarga para llenar el tiempo: el revelado del
  monograma pasa de 1.1 s a 1.7 s y la línea aparece en el segundo 1 y avanza lineal, sin depender de
  la carga real, hasta completarse a los 3 s desde el primer pintado. La salida (viaje del monograma y
  telón) es la misma. El tope y el aviso de JS tardío (`data-loader-late`, el doble para el `data-loaded`
  forzado) usan `maxDuration`.
- **Enlaces a otras páginas apuntan a `#`:** el sitio se comparte para revisar solo la home, así que todo
  enlace interno que no vaya a `/` (ni a un ancla) lleva `href="#"` y no navega. Siguen siendo enlaces en
  todo lo demás: cursor, hover, foco, estilos y su `onClick` (el drawer se cierra), y el clic no mueve el
  scroll. Afecta al drawer y al pie (Projects, The Practice, News, Contact, Privacy Policy), al pie de
  foto del hero, a las tarjetas de proyecto (con su hover reveal), a «View All Projects», a «careers
  page» y a «privacy policy» del formulario (sin `target="_blank"`). Home, las redes y `mailto:`/`tel:`
  no cambian. Se hace con `ui/SiteLink` (`lib/presentation.ts`): **todo enlace nuevo debe usar
  `SiteLink` en lugar de `next/link`** para respetarlo. Las URL escritas a mano (`/projects`…) siguen
  abriéndose.
- Todos los valores salen de `lib/motion/loaderConfig.ts`; para ajustar la demo se cambian ahí.
