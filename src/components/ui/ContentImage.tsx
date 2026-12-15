import Image from 'next/image'

import type { ImageAsset } from '@/lib/data/types'

type ContentImageProps = {
  image: ImageAsset
  /** Obligatorio: ancho que ocupará la imagen en cada breakpoint. */
  sizes: string
  /** Rellena el contenedor (que debe ser `relative` y definir su proporción). */
  fill?: boolean
  /** Para la imagen principal visible al cargar (LCP). */
  eager?: boolean
  className?: string
}

export function ContentImage({ image, sizes, fill, eager, className = '' }: ContentImageProps) {
  const { x, y } = image.focalPoint

  return (
    <Image
      src={image.src}
      alt={image.alt}
      sizes={sizes}
      {...(fill ? { fill: true } : { width: image.width, height: image.height })}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      placeholder={image.lqip ? 'blur' : 'empty'}
      blurDataURL={image.lqip}
      className={`${fill ? 'object-cover' : 'h-auto w-full'} ${className}`}
      style={fill ? { objectPosition: `${x * 100}% ${y * 100}%` } : undefined}
    />
  )
}
