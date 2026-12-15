/**
 * DATOS DE EJEMPLO. Las fotos son reales; categorías, años, ubicaciones y textos son
 * inventados y deben revisarse antes de publicar.
 */
import type { Project } from '../src/lib/data/types'
import { image } from './image'
import { paragraphs } from './richText'

const batheaston = (n: number, alt: string) =>
  image(`/images/projects/batheaston-house/${n}.jpg`, alt)
const croweHall = (n: number, alt: string) => image(`/images/projects/crowe-hall/${n}.jpg`, alt)
const newHouse = (n: number, alt: string) =>
  image(`/images/projects/new-house-in-bath/${n}.jpg`, alt)
const oldRectory = (n: number, alt: string) =>
  image(`/images/projects/the-old-rectory/${n}.jpg`, alt)

const batheastonHouse = [
  batheaston(1, 'Georgian stone house seen across a lawn bordered with white hydrangeas'),
  batheaston(2, 'Kitchen with cream cabinetry, a long timber table and a range cooker'),
  batheaston(3, 'Panelled stair hall with a dark timber balustrade and stone-coloured runner'),
  batheaston(4, 'First-floor landing with wall panelling and an arched window'),
  batheaston(5, 'Panelled dining room with a long table and tall sash windows'),
] as const

const crowe = [
  croweHall(1, 'Neoclassical stone house above a striped lawn and a lily pond'),
  croweHall(2, 'Stair hall with a coffered ceiling, rooflights and an iron balustrade'),
  croweHall(3, 'Rough stone doorway leading through to a timber kitchen'),
  croweHall(4, 'Arched landing with a round window and parquet floor'),
  croweHall(5, 'Garden room lit by a tall glazed roof lantern'),
] as const

const house = [
  newHouse(1, 'Stone terrace and lawn overlooking the city and hills of Bath'),
  newHouse(2, 'Sitting room with a curved bay of tall doors and a drum pendant light'),
  newHouse(3, 'Stone staircase with a glass balustrade and recessed step lights'),
  newHouse(4, 'Curved stone garden wall with steps and a round window at dusk'),
  newHouse(5, 'Open-plan kitchen and living space with a stone island'),
] as const

const rectory = [
  oldRectory(1, 'Rear of a stone rectory with a new garden room and planted lawn'),
  oldRectory(2, 'Entrance front of a rendered house with a stone porch and gravel drive'),
  oldRectory(3, 'Octagonal stone garden room with tall windows opening onto a terrace'),
  oldRectory(4, 'Kitchen seen through a wide stone arch, lit by a roof lantern'),
  oldRectory(5, 'Dining table beneath a roof lantern with the kitchen beyond'),
] as const

// En cada proyecto, 1.jpg es la copia del archivo «thumbnail» original y 2–4 son las del hover.
function describe(slug: string, title: string) {
  return paragraphs(
    slug,
    `Placeholder description for ${title}.`,
    'Replace this text with the practice’s account of the project.',
  )
}

export const projects: Project[] = [
  {
    title: 'Crowe Hall',
    slug: 'crowe-hall',
    category: 'restorations-extensions',
    year: 2024,
    location: 'Bath',
    cover: crowe[0],
    gallery: crowe.slice(1),
    thumbnail: crowe[0],
    hoverImages: [crowe[1], crowe[2], crowe[3]],
    description: describe('crowe-hall', 'Crowe Hall'),
    featured: true,
    orderRank: '0|100008:',
  },
  {
    title: 'Batheaston House',
    slug: 'batheaston-house',
    category: 'restorations-extensions',
    year: 2023,
    location: 'Batheaston, Bath',
    cover: batheastonHouse[0],
    gallery: batheastonHouse.slice(1),
    thumbnail: batheastonHouse[0],
    hoverImages: [batheastonHouse[1], batheastonHouse[2], batheastonHouse[3]],
    description: describe('batheaston-house', 'Batheaston House'),
    featured: true,
    orderRank: '0|10000o:',
  },
  {
    title: 'The Old Rectory',
    slug: 'the-old-rectory',
    category: 'restorations-extensions',
    year: 2021,
    location: 'Somerset',
    cover: rectory[0],
    gallery: rectory.slice(1),
    thumbnail: rectory[0],
    hoverImages: [rectory[1], rectory[2], rectory[3]],
    description: describe('the-old-rectory', 'The Old Rectory'),
    featured: true,
    orderRank: '0|100014:',
  },
  {
    title: 'New House in Bath',
    slug: 'new-house-in-bath',
    category: 'new-houses',
    year: 2022,
    location: 'Bath',
    cover: house[0],
    gallery: house.slice(1),
    // Mismo archivo que house[0], con el punto de interés que reproduce el recorte de Figma.
    thumbnail: { ...house[0], focalPoint: { x: 0.11, y: 0.5 } },
    hoverImages: [house[1], house[2], house[3]],
    description: describe('new-house-in-bath', 'New House in Bath'),
    featured: true,
    orderRank: '0|10001k:',
  },
  // Dos proyectos ficticios con fotos repetidas, para probar el grid y portadas verticales.
  {
    title: 'Sample: Stair Study',
    slug: 'sample-stair-study',
    category: 'conversion',
    year: 2020,
    location: 'Sample location',
    cover: crowe[1],
    gallery: [batheastonHouse[2], house[2]],
    description: describe('sample-stair-study', 'Sample: Stair Study'),
    featured: false,
    orderRank: '0|100020:',
  },
  {
    title: 'Sample: Garden Rooms',
    slug: 'sample-garden-rooms',
    category: 'hotels',
    year: 2019,
    location: 'Sample location',
    cover: crowe[4],
    gallery: [rectory[2], rectory[4]],
    description: describe('sample-garden-rooms', 'Sample: Garden Rooms'),
    featured: false,
    orderRank: '0|10002g:',
  },
]
