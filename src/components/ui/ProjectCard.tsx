import { HoverReveal } from '@/components/effects/HoverReveal'
import type { Project } from '@/lib/data/types'

import { ContentImage } from './ContentImage'
import { ProjectTitle } from './ProjectTitle'
import { SiteLink } from './SiteLink'

type ProjectCardProps = { project: Project; eager?: boolean }

export function ProjectCard({ project, eager }: ProjectCardProps) {
  const thumbnail = project.thumbnail ?? project.cover

  return (
    // Contenedor de tamaño: el título escala con el ancho de la tarjeta (cqi).
    <article className="@container">
      <SiteLink href={`/projects/${project.slug}`} className="block focus-visible:outline-butter">
        <div className="relative aspect-789/483">
          {project.hoverImages ? (
            <HoverReveal thumbnail={thumbnail} images={project.hoverImages} eager={eager} />
          ) : (
            <ContentImage
              image={thumbnail}
              fill
              eager={eager}
              sizes="(min-width: 768px) 45vw, 92vw"
            />
          )}
        </div>
        {/* top: mismo ajuste óptico, para que las letras se encimen lo mismo que en Figma. */}
        <ProjectTitle
          as="h3"
          className="relative top-[0.09em] z-10 -mt-[0.53em] text-center text-card-title text-paper"
        >
          {project.title}
        </ProjectTitle>
      </SiteLink>
    </article>
  )
}
