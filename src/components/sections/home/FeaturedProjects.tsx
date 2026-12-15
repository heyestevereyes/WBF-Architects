import { ProjectCard } from '@/components/ui/ProjectCard'
import { getCategories, getProjects } from '@/lib/data'

import { CategoryFilter } from './CategoryFilter'

export async function FeaturedProjects() {
  const [projects, categories] = await Promise.all([
    getProjects({ featured: true }),
    getCategories(),
  ])

  return (
    <section
      aria-labelledby="projects-heading"
      className="bg-forest px-wide-gutter pt-projects-top pb-projects-bottom text-paper"
    >
      <div className="flex flex-col items-start gap-projects-head">
        {/* Ajuste óptico: Figma coloca Ashcroft más abajo dentro de su línea que el navegador. */}
        <h2
          id="projects-heading"
          className="relative top-[0.15em] -mb-[0.16em] text-section-title uppercase"
        >
          Projects
        </h2>
        <p className="font-sans text-section-sub font-medium">Featured projects</p>
        <CategoryFilter categories={categories} />
      </div>

      <ul className="mt-projects-grid grid grid-cols-1 gap-x-projects-col gap-y-projects-row md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
