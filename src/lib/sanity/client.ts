import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, studioUrl } from './env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // La caché la gestiona Next (por tags); el CDN de la API podría devolver datos viejos
  // justo después del webhook.
  useCdn: false,
  perspective: 'published',
  stega: { studioUrl },
})
