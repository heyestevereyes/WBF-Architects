import 'server-only'

import type { PortableTextBlock } from 'next-sanity'
import { cache } from 'react'

import { siteConfig } from '@/lib/site'

import { publishedFetch, sanityFetch } from './fetch'
import { toOgImageUrl, toSiteImage, type RawImage } from './image'
import {
  ABOUT_PAGE_QUERY,
  FEATURED_PROJECTS_QUERY,
  HOME_PAGE_QUERY,
  PROJECT_QUERY,
  PROJECT_SLUGS_QUERY,
  PROJECTS_QUERY,
  SITE_SETTINGS_QUERY,
} from './queries'
import type { AboutPage, HomePage, Project, ProjectSummary, SiteImage, SiteSettings } from './types'

/**
 * Única puerta de entrada al contenido. Páginas y componentes importan de aquí
 * y reciben tipos propios, sin detalles de Sanity.
 */

type RawProjectSummary = {
  _id: string
  title: string | null
  slug: string | null
  category: string | null
  year: number | null
  location: string | null
  featured: boolean
  cover: RawImage | null
}

function toProjectSummary(raw: RawProjectSummary): ProjectSummary {
  return {
    id: raw._id,
    title: raw.title ?? 'Untitled project',
    slug: raw.slug ?? '',
    category: raw.category,
    year: raw.year,
    location: raw.location,
    featured: raw.featured,
    cover: toSiteImage(raw.cover),
  }
}

export async function getProjects(): Promise<ProjectSummary[]> {
  const data = await sanityFetch({ query: PROJECTS_QUERY, tags: ['project'] })
  return (data ?? []).map(toProjectSummary)
}

export async function getFeaturedProjects(): Promise<ProjectSummary[]> {
  const data = await sanityFetch({ query: FEATURED_PROJECTS_QUERY, tags: ['project'] })
  return (data ?? []).map(toProjectSummary)
}

export async function getProjectSlugs(): Promise<string[]> {
  const data = await publishedFetch({ query: PROJECT_SLUGS_QUERY, tags: ['project'] })
  return (data ?? []).flatMap(({ slug }) => (slug ? [slug] : []))
}

export async function getProject(
  slug: string,
  { stega = true }: { stega?: boolean } = {},
): Promise<Project | null> {
  const data = await sanityFetch({
    query: PROJECT_QUERY,
    params: { slug },
    tags: ['project'],
    stega,
  })
  if (!data) return null

  return {
    ...toProjectSummary(data),
    description: (data.description ?? []) as PortableTextBlock[],
    summary: data.summary?.replace(/\s+/g, ' ').trim() || null,
    gallery: (data.gallery ?? [])
      .map((image) => toSiteImage(image, image._key))
      .filter((image): image is SiteImage => image !== null),
    ogImageUrl: toOgImageUrl(data.cover),
  }
}

export async function getHomePage(): Promise<HomePage> {
  // Incluye datos del proyecto enlazado: también debe revalidarse al editar proyectos.
  const data = await sanityFetch({ query: HOME_PAGE_QUERY, tags: ['homePage', 'project'] })
  const project = data?.project

  return {
    heroImage: toSiteImage(data?.image),
    heroProject: project?.slug
      ? {
          title: project.title ?? 'Untitled project',
          slug: project.slug,
          location: project.location,
        }
      : null,
  }
}

export async function getAboutPage(): Promise<AboutPage | null> {
  const data = await sanityFetch({ query: ABOUT_PAGE_QUERY, tags: ['aboutPage'] })
  if (!data) return null

  return {
    title: data.title ?? 'About',
    intro: data.intro,
    body: (data.body ?? []) as PortableTextBlock[],
    image: toSiteImage(data.image),
  }
}

export const getSiteSettings = cache(
  async ({ stega = true }: { stega?: boolean } = {}): Promise<SiteSettings> => {
    const data = await sanityFetch({
      query: SITE_SETTINGS_QUERY,
      tags: ['siteSettings'],
      stega,
    })
    const ogImageUrl = toOgImageUrl(data?.ogImage)

    return {
      tagline: data?.tagline || siteConfig.tagline,
      contactEmail: data?.contactEmail ?? null,
      phone: data?.phone ?? null,
      address: data?.address ?? null,
      socialLinks: (data?.socialLinks ?? []).flatMap(({ _key, platform, url }) =>
        platform && url ? [{ key: _key, platform, url }] : [],
      ),
      seoTitle: data?.seoTitle || siteConfig.name,
      seoDescription: data?.seoDescription || siteConfig.description,
      ogImage: ogImageUrl ? { url: ogImageUrl, alt: data?.ogImage?.alt ?? siteConfig.name } : null,
    }
  },
)
