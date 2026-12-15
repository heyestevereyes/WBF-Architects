import { NextStudio } from 'next-sanity/studio'

import { isSanityConfigured } from '@/lib/sanity/env'

import config from '../../../../sanity.config'

export const dynamic = 'force-static'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ fontFamily: 'system-ui', padding: 24 }}>
        <h1>CMS pendiente de configurar</h1>
        <p>El sitio usa por ahora contenido local. El panel se activará al conectar Sanity.</p>
      </main>
    )
  }

  return <NextStudio config={config} />
}
