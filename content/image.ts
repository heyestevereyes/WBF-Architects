import type { ImageAsset } from '../src/lib/data/types'
import manifest from './images.generated.json'

/** Imagen local de public/images; las dimensiones y el LQIP salen de `pnpm images`. */
export function image(src: string, alt: string, focalPoint = { x: 0.5, y: 0.5 }): ImageAsset {
  const meta = (manifest as Record<string, { width: number; height: number; lqip: string }>)[src]
  if (!meta) throw new Error(`Falta ${src} en images.generated.json: ejecuta pnpm images`)
  return { src, alt, focalPoint, ...meta }
}
