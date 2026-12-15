/**
 * Contenido del sitio. Los campos coinciden uno a uno con los schemas de sanity/schemas;
 * solo cambia la forma en que Sanity envuelve algunos valores (ya resueltos aquí):
 * slug → string, referencia → documento completo, imagen → ImageAsset, hotspot → focalPoint.
 */
import type { PortableTextBlock } from '@portabletext/react'

export type ImageAsset = {
  src: string
  /** Dimensiones reales en píxeles (después del recorte, si lo hay). */
  width: number
  height: number
  alt: string
  lqip?: string
  /** Punto de interés (0–1), equivalente al hotspot; se usa como object-position. */
  focalPoint: { x: number; y: number }
}

export type RichText = PortableTextBlock[]

export type CategorySlug = 'conversion' | 'new-houses' | 'restorations-extensions' | 'hotels'

export type Category = { slug: CategorySlug; label: string }

/** sanity/schemas/project.ts */
export type Project = {
  title: string
  slug: string
  category: CategorySlug
  year: number
  location: string
  cover: ImageAsset
  gallery: ImageAsset[]
  /** Foto de la tarjeta. Opcional solo porque los proyectos de ejemplo no tienen fotos propias. */
  thumbnail?: ImageAsset
  /** Las tres fotos del hover, en orden. */
  hoverImages?: [ImageAsset, ImageAsset, ImageAsset]
  description?: RichText
  featured: boolean
  /** Orden manual; se ordena como texto. */
  orderRank: string
}

/** Noticia del blog. Todavía sin schema en Sanity: se creará con la sección de blog. */
export type Post = {
  slug: string
  title: string
  /** AAAA-MM-DD. */
  date: string
  tags: string[]
  cover: ImageAsset
  excerpt: string
}

/** sanity/schemas/homePage.ts */
export type HomePage = {
  hero: {
    heroImage: ImageAsset
    heroProject: Project
  }
  intro: {
    label: string
    paragraphs: string[]
  }
}

/** sanity/schemas/aboutPage.ts */
export type AboutPage = {
  title: string
  intro?: string
  image?: ImageAsset
  body?: RichText
}

export type SocialLink = {
  platform: 'Instagram' | 'LinkedIn' | 'Facebook' | 'Pinterest' | 'Houzz'
  url: string
}

/** sanity/schemas/siteSettings.ts */
export type SiteSettings = {
  tagline: string
  contactEmail: string
  phone?: string
  address?: string
  socialLinks?: SocialLink[]
  seoTitle?: string
  seoDescription?: string
  ogImage?: ImageAsset
}
