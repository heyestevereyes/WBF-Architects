/** Datos de contacto y SEO de EJEMPLO: sustituir por los reales. */
import type { SiteSettings } from '../src/lib/data/types'
import { image } from './image'

export const siteSettings: SiteSettings = {
  tagline: 'Watson, Bertram & Fell Architects',
  contactEmail: 'studio@example.com',
  phone: '+44 0000 000000',
  address: 'Example address\nBath\nUnited Kingdom',
  socialLinks: [{ platform: 'Instagram', url: 'https://www.instagram.com/' }],
  seoTitle: 'Watson, Bertram & Fell Architecture Practice',
  seoDescription: 'Placeholder description of the architecture practice.',
  ogImage: image(
    '/images/projects/batheaston-house/1.jpg',
    'Georgian stone house seen across a lawn bordered with white hydrangeas',
  ),
}
