import { loaderConfig } from '@/lib/motion/loaderConfig'

/*
 * Lo que el loader necesita antes de que cargue cualquier JavaScript. El layout (servidor) lo mete
 * en <head> para que el loader sea visible desde el primer pintado y el sitio nunca se vea a medias.
 */

/** Se guarda al terminar el loader: así solo sale en la primera carga de la sesión. */
export const LOADER_STORAGE_KEY = 'wbf:loader'

/** SiteLoader la pone a true cuando arranca (ver el tope de 4s en el script). */
export const LOADER_STARTED_FLAG = '__wbfLoaderStarted'

/**
 * `data-loaded` en <html> significa «el loader ya no está»: lo pone este script si la sesión ya lo
 * vio, y SiteLoader al terminar. Con red lenta el JS puede tardar más que el tope (maxDuration, 4s): si
 * entonces SiteLoader no ha arrancado, `data-loader-late` hace que el CSS lo retire con un fundido.
 * Si el JS falla del todo, al doble del tope (8s) se pone `data-loaded` para no dejar el sitio tapado.
 */
const { oncePerSession, maxDuration } = loaderConfig
// En modo presentación no se consulta la sesión: el loader sale en cada carga.
const sessionCheck = oncePerSession
  ? `try{if(sessionStorage.getItem('${LOADER_STORAGE_KEY}'))d.setAttribute('data-loaded','')}catch(e){}`
  : ''
export const loaderHeadScript = `(function(){var d=document.documentElement;${sessionCheck}setTimeout(function(){if(!d.hasAttribute('data-loaded')&&!window.${LOADER_STARTED_FLAG})d.setAttribute('data-loader-late','')},${maxDuration});setTimeout(function(){d.setAttribute('data-loaded','')},${maxDuration * 2})})()`

/*
 * Medidas del diseño: monograma de clamp(96px, 8vw, 160px); la línea de 1px a 32px de él, y 0.5579 es
 * alto/ancho del SVG (736.006 / 659.633) dividido entre 2. Mientras `data-loaded` no exista el body
 * no se desplaza y el monograma y los textos del hero esperan su entrada (opacity 0). El fondo de
 * <html> también es pine: con `scrollbar-gutter: stable` y sin barra, el hueco de la barra (15px en
 * Windows) enseñaría el fondo oscuro de la página junto al loader.
 */
export const loaderCriticalCss = `
#site-loader{--w:clamp(96px,8vw,160px);position:fixed;inset:0;z-index:100;height:100svh;overflow:hidden}
#site-loader [data-loader-panel]{position:absolute;inset:0;background:var(--color-pine,#143E2B)}
#site-loader [data-loader-stage]{position:absolute;inset:0;display:grid;place-items:center}
#site-loader [data-loader-mark]{width:var(--w);color:var(--color-cream,#FFF7E2);clip-path:inset(100% 0 0 0)}
#site-loader [data-loader-mark] svg{display:block;width:100%;height:auto}
#site-loader [data-loader-line-wrap]{position:absolute;left:0;right:0;top:calc(50% + var(--w)*.5579 + 32px);display:flex;justify-content:center}
#site-loader [data-loader-line]{width:min(120px,60vw);height:1px;background:var(--color-butter,#FFEE8B);transform:scaleX(0);transform-origin:left;opacity:0}
html[data-loaded] #site-loader{display:none}
html[data-loader-late] #site-loader{opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s .4s}
html:not([data-loaded]):not([data-loader-late]){background:var(--color-pine,#143E2B)}
html:not([data-loaded]):not([data-loader-late]) body{overflow:hidden}
html:not([data-loaded]):not([data-loader-late]) [data-hero-monogram],html:not([data-loaded]):not([data-loader-late]) [data-hero-intro]{opacity:0}
@media (prefers-reduced-motion:reduce){#site-loader [data-loader-mark]{clip-path:none}#site-loader [data-loader-line]{opacity:1}}
`

/** Sin JavaScript el loader no podría irse: se anula. */
export const loaderNoscriptCss = `#site-loader{display:none}html:not([data-loaded]) body{overflow:auto}html:not([data-loaded]) [data-hero-monogram],html:not([data-loaded]) [data-hero-intro]{opacity:1}`
