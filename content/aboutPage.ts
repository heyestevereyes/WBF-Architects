import type { AboutPage } from '../src/lib/data/types'
import { image } from './image'
import { paragraphs } from './richText'

export const aboutPage: AboutPage = {
  title: 'About the practice',
  intro: 'Placeholder introduction to Watson, Bertram & Fell.',
  image: image(
    '/images/projects/crowe-hall/1.jpg',
    'Neoclassical stone house above a striped lawn and a lily pond',
  ),
  body: paragraphs('about', 'Replace this text with the history and approach of the practice.'),
}
