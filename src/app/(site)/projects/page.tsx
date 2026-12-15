import type { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { ProjectGrid } from '@/components/ui/ProjectGrid'
import { buildMetadata } from '@/lib/metadata'
import { getProjects } from '@/lib/data'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Projects', path: '/projects' })
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <Container className="pt-page-top pb-section">
      <h1 className="mb-stack text-display">Projects</h1>
      {/* h2 oculto: las tarjetas usan h3 */}
      <h2 className="sr-only">All projects</h2>
      <ProjectGrid projects={projects} />
    </Container>
  )
}
