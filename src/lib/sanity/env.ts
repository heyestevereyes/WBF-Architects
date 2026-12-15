// Las referencias a process.env deben ser literales para que Next las inserte en el navegador.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing-project-id'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-12-01'
export const studioUrl = '/studio'

/** Sin ID de proyecto el sitio compila y muestra estados vacíos en lugar de fallar. */
export const isSanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
