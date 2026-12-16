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
    // Versiones de public/videos/hero (ver scripts de ffmpeg en CLAUDE.md). Los móviles y tablets
    // (<1024px) descargan la de 720p; el resto, AV1 en WebM si el navegador lo soporta o H.264.
    video: {
      sources: [
        {
          src: '/videos/hero/hero-1080.webm',
          type: 'video/webm; codecs="av01.0.08M.08"',
          media: '(min-width: 1024px)',
        },
        { src: '/videos/hero/hero-1080.mp4', type: 'video/mp4', media: '(min-width: 1024px)' },
        { src: '/videos/hero/hero-720.mp4', type: 'video/mp4', media: '(max-width: 1023px)' },
      ],
      poster: { src: '/videos/hero/hero-poster.jpg', width: 1920, height: 1080 },
    },
  },
  intro: {
    label: 'Introducing The Practice',
    paragraphs: [
      'Watson, Bertram, & Fell is a long-established, award-winning practice with a distinguished reputation for producing fine architecture for all manner of properties.',
      'Director and principal architect, Mark Watson, leads a team of eight individuals, with particular expertise working on listed properties and building in sensitive areas.',
    ],
  },
  // Recorte de la foto del diseño de Figma con su mismo encuadre (794×852: es todo lo que da la fuente).
  contactImage: image(
    '/images/site/contact-architect-sketch.jpg',
    'An architect sketching over a site plan with a pencil',
  ),
}
