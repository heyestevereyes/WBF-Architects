import type { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { ContactDetails } from '@/components/ui/ContactDetails'
import { buildMetadata } from '@/lib/metadata'
import { getSiteSettings } from '@/lib/data'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'Contact', path: '/contact' })
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <Container className="pt-page-top pb-section">
      <h1 className="mb-stack text-display">Contact</h1>
      <div className="text-lg">
        <ContactDetails settings={settings} />
      </div>
    </Container>
  )
}
