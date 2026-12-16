/*
 * Tiempos del loader (ver «Loader» en CLAUDE.md). Sin dependencias del navegador: lo leen el
 * servidor (script del <head>) y el cliente (SiteLoader).
 *
 * NEXT_PUBLIC_LOADER_DEMO=true activa el modo presentación: el loader dura más, con una entrada
 * más pausada, y sale en cada carga de página. Next sustituye la variable al compilar, así que hay
 * que reiniciar `pnpm dev` (o volver a compilar) al cambiarla. Debe escribirse tal cual,
 * `process.env.NEXT_PUBLIC_…`, para que se sustituya.
 */
const demo = process.env.NEXT_PUBLIC_LOADER_DEMO === 'true'

export const loaderConfig = {
  demo,
  /** ms que el loader permanece como mínimo, contados desde el primer pintado. */
  minDuration: demo ? 3000 : 1600,
  /** ms desde el inicio de la carga tras los que sale aunque la carga real no haya terminado. */
  maxDuration: demo ? 5000 : 4000,
  /** Solo la primera carga de la sesión (sessionStorage); en modo presentación, en todas. */
  oncePerSession: !demo,
  /** Segundos que dura el revelado del monograma (clip-path de abajo arriba). */
  reveal: demo ? 1.7 : 1.1,
  /** Segundo en que aparece la línea de progreso y lo que tarda su fundido. */
  lineAt: demo ? 1.0 : 1.1,
  lineFade: demo ? 0.4 : 0.3,
} as const

/** Lo que tarda la entrada completa: nunca se corta, ni con red lenta. */
export const loaderEntrance = Math.max(
  loaderConfig.reveal,
  loaderConfig.lineAt + loaderConfig.lineFade,
)
