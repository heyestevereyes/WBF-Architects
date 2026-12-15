import type { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { buildMetadata } from '@/lib/metadata'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Privacy policy', path: '/privacy' })
}

/** Página provisional: falta su contenido. */
export default function PrivacyPage() {
  return (
    <Container className="pt-page-top pb-section">
      <h1 className="mb-stack text-display">Privacy policy</h1>
      <p className="text-lg">Our privacy policy will be published here soon.</p>
    </Container>
  )
}
