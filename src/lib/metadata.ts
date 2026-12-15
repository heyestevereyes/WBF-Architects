import type { Metadata } from 'next'

import { getSiteSettings } from '@/lib/data'
import { cleanText } from '@/lib/data/text'
import type { ImageAsset } from '@/lib/data/types'
import { siteConfig } from '@/lib/site'

type PageMetadata = {
  title?: string
  description?: string
  path: string
  image?: ImageAsset
}

/**
 * Metadata de una página con los valores por defecto de los ajustes del sitio.
 * Next no fusiona `openGraph` entre layout y página, por eso se construye completo.
 */
export async function buildMetadata({
  title,
  description,
  path,
  image,
}: PageMetadata): Promise<Metadata> {
  const settings = cleanText(await getSiteSettings())
  const pageTitle = title && cleanText(title)
  const defaultTitle = settings.seoTitle ?? siteConfig.name
  const pageDescription = cleanText(
    description || settings.seoDescription || siteConfig.description,
  )
  const ogImage = image ?? settings.ogImage

  return {
    title: pageTitle ?? { absolute: defaultTitle },
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      locale: 'en_GB',
      url: path,
      title: pageTitle ? `${pageTitle} | ${siteConfig.name}` : defaultTitle,
      description: pageDescription,
      images: ogImage && [
        { url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt },
      ],
    },
  }
}
