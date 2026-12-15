import type { Project } from '@/lib/data/types'

import { ProjectCard } from './ProjectCard'

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return <p className="text-muted">No projects to show yet.</p>

  return (
    <ul className="grid gap-x-6 gap-y-stack sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} eager={index === 0} />
        </li>
      ))}
    </ul>
  )
}
