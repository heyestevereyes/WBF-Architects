import { parseBody } from 'next-sanity/webhook'
import { revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'

import { isSanityConfigured } from '@/lib/sanity/env'
import { isCacheTag } from '@/lib/sanity/tags'

/**
 * Webhook de Sanity. La petición llega firmada con SANITY_REVALIDATE_SECRET.
 * Proyección del webhook: {_type}
 */
export async function POST(request: NextRequest) {
  if (!isSanityConfigured) {
    return NextResponse.json({ message: 'CMS pendiente de configurar' }, { status: 503 })
  }

  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ message: 'Missing SANITY_REVALIDATE_SECRET' }, { status: 500 })
  }

  let parsed
  try {
    // `true`: espera a que Content Lake sea consistente antes de invalidar.
    parsed = await parseBody<{ _type?: string }>(request, secret, true)
  } catch {
    return NextResponse.json({ message: 'Invalid body' }, { status: 400 })
  }

  if (!parsed.isValidSignature) {
    return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
  }

  const type = parsed.body?._type
  if (!isCacheTag(type)) {
    return NextResponse.json({ message: 'Unknown document type' }, { status: 400 })
  }

  // expire: 0 → la siguiente visita ya recibe el contenido nuevo, nunca el antiguo.
  revalidateTag(type, { expire: 0 })
  return NextResponse.json({ revalidated: type })
}
