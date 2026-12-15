import 'server-only'

import { draftMode } from 'next/headers'

import { isSanityConfigured } from '@/lib/sanity/env'

/** Vista previa de borradores: solo existe cuando haya un CMS configurado. */
export async function isPreview(): Promise<boolean> {
  if (!isSanityConfigured) return false
  return (await draftMode()).isEnabled
}
