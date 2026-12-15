'use client'

import type { ImageLoaderProps } from 'next/image'

/** Loader global de next/image (ver next.config.ts): delega el redimensionado al CDN de Sanity. */
export default function sanityImageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (!src.startsWith('https://cdn.sanity.io/')) return `${src}?w=${width}`

  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  url.searchParams.set('fit', 'max')
  return url.toString()
}
