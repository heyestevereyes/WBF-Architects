/** Contacto: datos reales (los del diseño de Figma). SEO: de EJEMPLO, sustituir por el real. */
import type { SiteSettings } from '../src/lib/data/types'
import { image } from './image'

export const siteSettings: SiteSettings = {
  tagline: 'Watson, Bertram & Fell Architects',
  contactEmail: 'mail@wbf-bath.co.uk',
  careersUrl: '/careers',
  phone: '01 225 33 72 73',
  phoneLink: '+441225337273',
  address: '6 Old King Street, Bath, BA1 2JW',
  // TODO: aún no tenemos las URLs de los perfiles; estas llevan a la portada de cada red.
  instagramUrl: 'https://www.instagram.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  seoTitle: 'Watson, Bertram & Fell Architecture Practice',
  seoDescription: 'Placeholder description of the architecture practice.',
  ogImage: image(
    '/images/projects/batheaston-house/1.jpg',
    'Georgian stone house seen across a lawn bordered with white hydrangeas',
  ),
}
