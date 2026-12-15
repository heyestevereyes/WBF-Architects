/** Navegación principal: la usan el drawer del menú y el pie, así que solo existe esta lista. */
import type { NavLink } from '../src/lib/data/types'

export const navigation: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'The Practice', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
]
