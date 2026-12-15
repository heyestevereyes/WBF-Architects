import type { HomePage } from '../src/lib/data/types'
import { image } from './image'
import { projects } from './projects'

const heroProject = projects.find((project) => project.slug === 'new-house-in-bath')!

export const homePage: HomePage = {
  hero: {
    // Es la foto del diseño de Figma; el punto de interés reproduce su encuadre.
    heroImage: image(
      '/images/projects/new-house-in-bath/1.jpg',
      'Stone terrace and lawn of a new house overlooking the rooftops and hills of Bath',
      { x: 0.28, y: 0.5 },
    ),
    heroProject,
  },
  intro: {
    label: 'Introducing The Practice',
    paragraphs: [
      'Watson, Bertram, & Fell is a long-established, award-winning practice with a distinguished reputation for producing fine architecture for all manner of properties.',
      'Director and principal architect, Mark Watson, leads a team of eight individuals, with particular expertise working on listed properties and building in sensitive areas.',
    ],
  },
}
