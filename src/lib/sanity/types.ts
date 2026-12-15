import type { PortableTextBlock } from 'next-sanity'

/** Imagen ya normalizada: las dimensiones son las reales DESPUÉS del recorte del editor. */
export type SiteImage = {
  key: string
  src: string
  alt: string
  width: number
  height: number
  aspectRatio: number
  lqip: string | null
  /** Punto de interés relativo a la imagen recortada (0–1). */
  hotspot: { x: number; y: number }
}

export type RichTextValue = PortableTextBlock[]

export type ProjectSummary = {
  id: string
  title: string
  slug: string
  category: string | null
  year: number | null
  location: string | null
  featured: boolean
  cover: SiteImage | null
}

export type Project = ProjectSummary & {
  description: RichTextValue
  /** Texto plano para metadata. */
  summary: string | null
  gallery: SiteImage[]
  ogImageUrl: string | null
}

export type HomePage = {
  heroImage: SiteImage | null
  /** null si no hay proyecto elegido o no está publicado. */
  heroProject: { title: string; slug: string; location: string | null } | null
}

export type AboutPage = {
  title: string
  intro: string | null
  body: RichTextValue
  image: SiteImage | null
}

export type SocialLink = { key: string; platform: string; url: string }

export type SiteSettings = {
  tagline: string
  contactEmail: string | null
  phone: string | null
  address: string | null
  socialLinks: SocialLink[]
  seoTitle: string
  seoDescription: string
  ogImage: { url: string; alt: string } | null
}
