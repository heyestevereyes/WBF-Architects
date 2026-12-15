import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { NextResponse } from 'next/server'

import { client } from '@/lib/sanity/client'
import { isSanityConfigured } from '@/lib/sanity/env'

/** La llama la herramienta "Vista previa" del Studio con una URL firmada de un solo uso. */
export async function GET(request: Request) {
  if (!isSanityConfigured) {
    return NextResponse.json({ message: 'CMS pendiente de configurar' }, { status: 503 })
  }

  const token = process.env.SANITY_API_READ_TOKEN
  if (!token) {
    return NextResponse.json({ message: 'Missing SANITY_API_READ_TOKEN' }, { status: 500 })
  }

  return defineEnableDraftMode({ client: client.withConfig({ token }) }).GET(request)
}
