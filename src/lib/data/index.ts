import 'server-only'

/**
 * Única fuente de datos del sitio. Hoy lee de content/; al final del proyecto estas mismas
 * funciones consultarán Sanity (lib/sanity) sin cambiar su firma ni los componentes.
 */
import { aboutPage } from '@content/aboutPage'
import { categories } from '@content/categories'
import { homePage } from '@content/homePage'
import { navigation } from '@content/navigation'
import { posts } from '@content/posts'
import { projects } from '@content/projects'
import { siteSettings } from '@content/siteSettings'

import type {
  AboutPage,
  Category,
  HomePage,
  ImageAsset,
  NavLink,
  Post,
  Project,
  SiteSettings,
} from './types'

export async function getProjects({ featured }: { featured?: boolean } = {}): Promise<Project[]> {
  return projects
    .filter((project) => featured === undefined || project.featured === featured)
    .sort((a, b) => (a.orderRank < b.orderRank ? -1 : a.orderRank > b.orderRank ? 1 : 0))
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((project) => project.slug === slug) ?? null
}

/** Todas las fotos de proyectos (portadas y galerías), sin repetidas. */
export async function getProjectImages(): Promise<ImageAsset[]> {
  const images = (await getProjects()).flatMap(({ cover, gallery }) => [cover, ...gallery])
  return [...new Map(images.map((image) => [image.src, image])).values()]
}

/** En el orden en que se muestran los botones de filtro. */
export async function getCategories(): Promise<Category[]> {
  return categories
}

/** Las noticias más recientes primero. */
export async function getLatestPosts(limit: number): Promise<Post[]> {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit)
}

export async function getHomePage(): Promise<HomePage> {
  return homePage
}

export async function getAboutPage(): Promise<AboutPage> {
  return aboutPage
}

/** Enlaces del menú y del pie, en el orden en que se muestran. */
export async function getNavigation(): Promise<NavLink[]> {
  return navigation
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings
}
