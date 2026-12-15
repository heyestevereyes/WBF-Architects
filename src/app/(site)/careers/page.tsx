import type { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/metadata'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Careers', path: '/careers' })
}

/** Página provisional: falta su contenido. */
export default function CareersPage() {
  return (
    <Container className="pt-page-top pb-section">
      <h1 className="mb-stack text-display">Careers</h1>
      <p className="text-lg">Open positions will be listed here soon.</p>
    </Container>
  )
}
