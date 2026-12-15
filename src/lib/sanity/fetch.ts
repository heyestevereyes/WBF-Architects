import 'server-only'

import type { ClientReturn, QueryParams } from '@sanity/client'
import { resolvePerspectiveFromCookies } from 'next-sanity/live'
import { cookies, draftMode } from 'next/headers'

import { client } from './client'
import { isSanityConfigured } from './env'
import type { CacheTag } from './tags'

/** Red de seguridad por si un webhook no llega; la publicación normal es por tags. */
const FALLBACK_REVALIDATE_SECONDS = 3600

type FetchOptions<Query extends string> = {
  query: Query
  params?: QueryParams
  tags: CacheTag[]
}

/** Contenido publicado y cacheado. Seguro fuera de una petición (generateStaticParams). */
export async function publishedFetch<const Query extends string>({
  query,
  params = {},
  tags,
}: FetchOptions<Query>): Promise<ClientReturn<Query> | null> {
  if (!isSanityConfigured) return null

  return client.fetch(query, params, {
    stega: false,
    ...(process.env.NODE_ENV === 'development'
      ? { cache: 'no-store' as const }
      : { next: { tags, revalidate: FALLBACK_REVALIDATE_SECONDS } }),
  })
}

/**
 * Como publishedFetch, pero en Draft Mode devuelve borradores sin caché.
 * `stega: false` para valores que no deben llevar marcas de edición visual (metadata).
 */
export async function sanityFetch<const Query extends string>({
  stega = true,
  ...options
}: FetchOptions<Query> & { stega?: boolean }): Promise<ClientReturn<Query> | null> {
  const token = process.env.SANITY_API_READ_TOKEN
  const { isEnabled: isDraftMode } = await draftMode()

  if (!isDraftMode || !token || !isSanityConfigured) return publishedFetch(options)

  const perspective = await resolvePerspectiveFromCookies({ cookies: await cookies() })

  return client.fetch(options.query, options.params ?? {}, {
    token,
    perspective,
    stega,
    cache: 'no-store',
  })
}
