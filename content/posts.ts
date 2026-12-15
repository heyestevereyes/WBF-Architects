/**
 * CONTENIDO PLACEHOLDER. Noticias, fechas y entradillas inventadas para maquetar «Latest News»;
 * las portadas son fotos de los proyectos. Sustituir por las noticias reales antes de publicar.
 */
import type { Post } from '../src/lib/data/types'
import { image } from './image'

const cover = (path: string, alt: string, focalPoint?: { x: number; y: number }) =>
  image(`/images/projects/${path}.jpg`, alt, focalPoint)

export const posts: Post[] = [
  {
    slug: 'barts-north-wing-georgian-group-award',
    title: 'Barts North Wing wins Georgian Group Award',
    date: '2026-12-08',
    tags: ['Awards', 'Projects'],
    cover: cover('crowe-hall/1', 'Neoclassical stone house above a striped lawn and a lily pond'),
    excerpt: 'Placeholder summary of the award announcement.',
  },
  {
    slug: 'crowe-hall-restoration-completes',
    title: 'Crowe Hall restoration completes after three years on site',
    date: '2026-11-20',
    tags: ['Projects', 'Heritage'],
    cover: cover(
      'crowe-hall/2',
      'Stair hall with a coffered ceiling, rooflights and iron balustrade',
    ),
    excerpt: 'Placeholder summary of the completed restoration.',
  },
  {
    slug: 'new-house-in-bath-shortlisted',
    title: 'New House in Bath shortlisted for a regional design award',
    date: '2026-11-02',
    tags: ['Awards'],
    cover: cover('new-house-in-bath/1', 'Stone terrace and lawn overlooking the city of Bath', {
      x: 0.2,
      y: 0.5,
    }),
    excerpt: 'Placeholder summary of the shortlisting.',
  },
  {
    slug: 'inside-the-old-rectory',
    title: 'Inside The Old Rectory: designing for a listed building',
    date: '2026-10-14',
    tags: ['Projects', 'Heritage'],
    cover: cover('the-old-rectory/1', 'Rear of a stone rectory with a new garden room'),
    excerpt: 'Placeholder summary of the project story.',
  },
  {
    slug: 'building-in-sensitive-areas',
    title: 'Building in sensitive areas: our approach to planning',
    date: '2026-09-23',
    tags: ['Insights'],
    cover: cover('the-old-rectory/3', 'Octagonal stone garden room opening onto a terrace'),
    excerpt: 'Placeholder summary of the article.',
  },
  {
    slug: 'mark-watson-conservation-advisory-panel',
    title: 'Mark Watson joins the city’s conservation advisory panel',
    date: '2026-09-01',
    tags: ['Practice'],
    cover: cover('batheaston-house/1', 'Georgian stone house across a lawn with white hydrangeas'),
    excerpt: 'Placeholder summary of the appointment.',
  },
  {
    slug: 'hiring-part-ii-architectural-assistant',
    title: 'We are hiring: Part II Architectural Assistant',
    date: '2026-08-12',
    tags: ['Practice', 'Careers'],
    cover: cover('new-house-in-bath/3', 'Stone staircase with a glass balustrade and step lights'),
    excerpt: 'Placeholder summary of the vacancy.',
  },
  {
    slug: 'batheaston-house-national-press',
    title: 'Batheaston House featured in the national architecture press',
    date: '2026-07-21',
    tags: ['Press', 'Projects'],
    cover: cover('batheaston-house/3', 'Panelled stair hall with a dark timber balustrade'),
    excerpt: 'Placeholder summary of the press feature.',
  },
]
