import { createImageUrlBuilder } from '@sanity/image-url'

import { dataset, projectId } from './env'
import type { SiteImage } from './types'

const builder = createImageUrlBuilder({ projectId, dataset })

export type RawImage = {
  alt?: string | null
  crop?: { top?: number; bottom?: number; left?: number; right?: number } | null
  hotspot?: { x?: number; y?: number; height?: number; width?: number } | null
  asset?: {
    _id: string
    lqip: string | null
    width: number | null
    height: number | null
  } | null
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

function source(image: RawImage & { asset: { _id: string } }) {
  return {
    asset: { _ref: image.asset._id },
    crop: image.crop ? { top: 0, bottom: 0, left: 0, right: 0, ...image.crop } : undefined,
    hotspot: image.hotspot ? { x: 0.5, y: 0.5, height: 1, width: 1, ...image.hotspot } : undefined,
  }
}

export function toSiteImage(image: RawImage | null | undefined, key?: string): SiteImage | null {
  const asset = image?.asset
  if (!image || !asset?.width || !asset.height) return null

  const { top = 0, bottom = 0, left = 0, right = 0 } = image.crop ?? {}
  const visibleX = 1 - left - right
  const visibleY = 1 - top - bottom
  const width = Math.round(asset.width * visibleX)
  const height = Math.round(asset.height * visibleY)

  return {
    key: key ?? asset._id,
    // Incluye el recorte (?rect=); el ancho y el formato los añade el loader de next/image.
    src: builder.image(source({ ...image, asset })).url(),
    alt: image.alt ?? '',
    width,
    height,
    aspectRatio: width / height,
    lqip: asset.lqip,
    hotspot: {
      x: clamp(((image.hotspot?.x ?? 0.5) - left) / visibleX),
      y: clamp(((image.hotspot?.y ?? 0.5) - top) / visibleY),
    },
  }
}

/** URL 1200×630 para Open Graph, centrada en el punto de interés. JPG por compatibilidad. */
export function toOgImageUrl(image: RawImage | null | undefined): string | null {
  const asset = image?.asset
  if (!image || !asset) return null
  return builder
    .image(source({ ...image, asset }))
    .width(1200)
    .height(630)
    .fit('crop')
    .format('jpg')
    .url()
}
