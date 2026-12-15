# WBF Website

Sitio web de **Watson, Bertram & Fell Architecture Practice**: portafolio de arquitectura con mucho
peso visual (fotografía de proyectos), movimiento cuidado, alto rendimiento y un CMS muy sencillo
para el cliente.

**Datos:** la integración con Sanity se hará **al final del proyecto**. Hoy todo sale de archivos
locales en `content/` y el sitio funciona sin ninguna variable de entorno.

## Estado del proyecto

**Secciones del Homepage terminadas:**

- Hero.
- «Introducing The Practice» (`IntroPractice`), con image trail que responde a la velocidad del cursor
  (`ImageTrail`).
- «Projects» (`FeaturedProjects`): grid con hover reveal de 3 imágenes (`HoverReveal`).
- Botón «View All Projects» (`ui/FullWidthLink`).
- «Latest News» (`LatestNews`): carrusel infinito con Embla. Sus noticias son placeholder y las
  tarjetas no enlazan hasta que exista el blog.

**Pendientes:**

- Menú drawer (diseño por definir).
- Página completa del blog.
- Filtros de categorías en «Projects» (`CategoryFilter` ya tiene el estado).
- Resto de secciones y páginas.
- Integración con Sanity, al final del proyecto.
- Licencia web de Ashcroft, antes del lanzamiento.

Las secciones se construyen una por una con su diseño de Figma, sin placeholders. Las animaciones y
efectos de hover/cursor se definen sección por sección: no añadirlos sin que se pidan.

## Diseño de referencia

**Diseño:** Figma `Lucky-Mob-Studio-Master` (`b7gxQgO1mS50uozUfTLmKm`); el hero es el nodo `87:3`,
sobre un frame de 1920×1080; «Introducing The Practice» es el nodo `91:38` (1920×774), «Projects» el
`111:7` (1920×1586) y «Latest News» el `126:189` (1920×1026). El código de Figma es solo referencia
visual: traducirlo a layout fluido, sin posiciones absolutas en píxeles.

**Idiomas:** el sitio público está en inglés; el panel del Studio y la documentación, en español.

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript 6 en modo strict
- Tailwind CSS 4 (configuración en CSS con `@theme`, sin `tailwind.config`)
- Sanity 7 + `next-sanity`, Studio embebido en `/studio` (preparado, aún sin conectar)
- GSAP + `@gsap/react`, Lenis; Embla (`embla-carousel-react`) para carruseles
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
    layout/          Footer, Container, MenuButton, MenuProvider, PreviewMode
    ui/              componentes base reutilizables
    sections/        secciones de página (home/Hero, IntroPractice, FeaturedProjects, LatestNews)
    effects/         efectos interactivos aislados (ImageTrail, HoverReveal)
  lib/
    data/            ÚNICA fuente de datos de la UI: funciones y tipos
    sanity/          cliente, queries, fetch, tipos e imágenes de Sanity (en espera)
    motion/          GSAP, Lenis, tokens de movimiento, reduced motion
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
scripts/             image-manifest.mjs (pnpm images)
projects/            fotografía original (no versionada)
```

La sección del despacho es `/about` para no chocar con `/studio` del CMS.

## Diseño global

- **Tipografías** (`src/fonts/index.ts`): `font-display` = Ashcroft Test Light (títulos; h1–h3 la usan
  por defecto) y `font-sans` = Google Sans (todo lo demás). Ashcroft es la versión de prueba: falta
  la licencia y le faltan glifos de puntuación.
- **Color:** además de la base oscura, `cream` (texto sobre fotos y fondos claros) y `butter`
  (botón de menú). Las secciones claras usan fondo `paper` (distinto de `cream`) y texto `rust`.
  La sección de proyectos usa fondo `forest` y el enlace a todo lo ancho, `pine`.
- **Ajuste óptico de Ashcroft:** Figma la dibuja algo más abajo que el navegador dentro de su línea.
  En textos grandes, comparar con el diseño y compensar con `top` en `em` (ver `FeaturedProjects` y
  `ProjectCard`).
- **Sin navbar.** Solo `MenuButton`, fijo arriba a la derecha en todas las páginas. Su estado sale de
  `useMenu()`; el drawer deberá usar `id="site-menu"` (sustituye al marcador oculto) y los enlaces
  de `siteConfig.nav`. Las páginas sin hero usan `pt-page-top` para no quedar bajo el botón.
- Medidas fluidas como tokens con `clamp()` en `globals.css`.

## Modelo de contenido

- **project**: `title`, `slug`, `category` (slug de `content/categories.ts`), `year`, `location`,
  `cover`, `gallery[]`, `thumbnail` (tarjeta), `hoverImages` (exactamente 3), `description` (portable
  text), `featured`, `orderRank` (orden manual por arrastre).
- **Categorías** (lista cerrada): `conversion`, `new-houses`, `restorations-extensions`, `hotels`.
- **Post** (noticia): `slug`, `title`, `date` (AAAA-MM-DD), `tags[]`, `cover`, `excerpt`. Solo existe
  como tipo y contenido placeholder (`content/posts.ts`); el schema de Sanity se creará con el blog.
- **homePage** (documento único): `hero.heroImage` y `hero.heroProject` (referencia a `project`; de
  ahí salen ubicación, nombre y enlace del pie de foto), e `intro.label` e `intro.paragraphs[]`.
- **aboutPage** (documento único): `title`, `intro`, `image`, `body`.
- **siteSettings** (documento único): `tagline`, `contactEmail`, `phone`, `address`, `socialLinks[]`,
  `seoTitle`, `seoDescription`, `ogImage`.
- Tipos auxiliares: `imageWithAlt` (imagen con hotspot y `alt` obligatorio) y `richText`.

Para el cliente, el panel tiene solo cuatro secciones: Página de inicio, Proyectos, Página del
despacho y Ajustes del sitio. Cada campo nuevo lleva `title` y `description` en español.

## Datos

```
content/*.ts  →  src/lib/data/  →  páginas y componentes
```

- `src/lib/data/index.ts`: `getProjects({ featured })`, `getProjectBySlug(slug)`, `getHomePage()`,
  `getAboutPage()`, `getSiteSettings()`, `getProjectImages()`, `getCategories()`,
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
- Las animaciones solo usan `transform` y `opacity`. Excepción: `ImageTrail` anima además `filter`
  (blur), porque es parte del efecto pedido. Los carruseles los mueve Embla, no GSAP; con reduced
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
