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
/** Una versión del video de la portada. `media` decide en qué pantallas se usa. */
export type VideoSource = {
  src: string
  /** Con códec si hace falta (`video/webm; codecs="av01.0.08M.08"`): el navegador descarta lo que no soporta. */
  type: string
  media?: string
}

export type HeroVideo = {
  /** En orden de preferencia: el navegador usa la primera que le sirva. */
  sources: VideoSource[]
  /** Primer fotograma del video. */
  poster: { src: string; width: number; height: number }
}

export type HomePage = {
  hero: {
    /** Foto del hero; es el respaldo cuando no hay video o no debe reproducirse. */
    heroImage: ImageAsset
    heroProject: Project
    video?: HeroVideo
  }
  intro: {
    label: string
    paragraphs: string[]
  }
  /** Foto de la mitad derecha de la sección de contacto. */
  contactImage: ImageAsset
}

/** sanity/schemas/aboutPage.ts */
export type AboutPage = {
  title: string
  intro?: string
  image?: ImageAsset
  body?: RichText
}

/** Enlace de la navegación principal (drawer y pie). */
export type NavLink = {
  label: string
  /** Ruta interna del sitio. */
  href: string
}

/** sanity/schemas/siteSettings.ts */
export type SiteSettings = {
  tagline: string
  contactEmail: string
  /** Ruta del sitio (/careers) o URL completa. */
  careersUrl: string
  /** Como se muestra: "01 225 33 72 73". */
  phone?: string
  /** Para el enlace tel: sin espacios y con prefijo: "+441225337273". */
  phoneLink?: string
  address?: string
  instagramUrl?: string
  linkedinUrl?: string
  seoTitle?: string
  seoDescription?: string
  ogImage?: ImageAsset
}
