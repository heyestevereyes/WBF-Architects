import { loaderConfig } from '@/lib/motion/loaderConfig'

/**
 * Modo presentación (NEXT_PUBLIC_LOADER_DEMO=true; ver «Modo presentación» en CLAUDE.md): el sitio
 * se comparte con el cliente para revisar solo la home, así que los enlaces a otras páginas apuntan
 * a «#» y no navegan, pero conservan todo su aspecto y sus estados (ver `SiteLink`).
 */
export const presentationMode = loaderConfig.demo

/** Un enlace interno que no lleva a la home: «/projects», «/about», «/privacy»… */
export function leavesHome(href: unknown): boolean {
  return typeof href === 'string' && href.startsWith('/') && href !== '/' && !href.startsWith('/#')
}
