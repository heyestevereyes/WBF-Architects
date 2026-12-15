import { toPlainText } from '@portabletext/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Container } from '@/components/layout/Container'
import { RichText } from '@/components/ui/RichText'
import { ContentImage } from '@/components/ui/ContentImage'
import { ProjectTitle } from '@/components/ui/ProjectTitle'
import { buildMetadata } from '@/lib/metadata'
import { getCategories, getProjectBySlug, getProjects } from '@/lib/data'

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return {}

  const summary = toPlainText(project.description ?? [])
    .replace(/\s+/g, ' ')
    .trim()

  return buildMetadata({
    title: project.title,
    description: summary.slice(0, 160),
    path: `/projects/${slug}`,
    image: project.cover,
  })
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) notFound()

  const categories = await getCategories()
  const facts = [
    ['Category', categories.find(({ slug }) => slug === project.category)?.label],
    ['Location', project.location],
    ['Year', project.year],
  ]

  return (
    <article className="space-y-section pt-page-top pb-section">
      <Container as="header">
        <ProjectTitle as="h1" className="text-display tracking-project">
          {project.title}
        </ProjectTitle>
        <dl className="mt-stack flex flex-wrap gap-x-10 gap-y-4">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted text-xs tracking-wide uppercase">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container>
        <ContentImage image={project.cover} eager sizes="(min-width: 1600px) 1480px, 100vw" />
      </Container>

      {project.description && (
        <Container>
          <RichText value={project.description} />
        </Container>
      )}

      {project.gallery.length > 0 && (
        <Container as="section" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="sr-only">
            Gallery
          </h2>
          <ul className="grid items-start gap-6 md:grid-cols-2">
            {project.gallery.map((image) => (
              <li key={image.src}>
                <ContentImage
                  image={image}
                  sizes="(min-width: 1600px) 730px, (min-width: 768px) 48vw, 90vw"
                />
              </li>
            ))}
          </ul>
        </Container>
      )}
    </article>
  )
}
