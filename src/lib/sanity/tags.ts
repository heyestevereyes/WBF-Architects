/** Un tag de caché por tipo de documento. El webhook revalida el del documento publicado. */
export const cacheTags = ['project', 'homePage', 'aboutPage', 'siteSettings'] as const

export type CacheTag = (typeof cacheTags)[number]

export function isCacheTag(value: unknown): value is CacheTag {
  return cacheTags.includes(value as CacheTag)
}
