/** Valores fijos de marca y valores de respaldo si Ajustes del sitio está vacío. */
export const siteConfig = {
  name: 'Watson, Bertram & Fell',
  legalName: 'Watson, Bertram & Fell Architecture Practice',
  description: 'Architecture practice.',
  tagline: 'Watson, Bertram & Fell Architects',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const
