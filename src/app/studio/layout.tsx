import type { Metadata } from 'next'
import { metadata as studioMetadata } from 'next-sanity/studio'
import type { ReactNode } from 'react'

export { viewport } from 'next-sanity/studio'

export const metadata: Metadata = { ...studioMetadata, title: 'Panel · Watson, Bertram & Fell' }

// Root layout propio: el Studio no carga los estilos ni el movimiento del sitio.
export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
