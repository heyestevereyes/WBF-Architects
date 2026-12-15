import { ContactDetails } from '@/components/ui/ContactDetails'
import type { SiteSettings } from '@/lib/data/types'
import { siteConfig } from '@/lib/site'

import { Container } from './Container'

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="mt-section border-t border-line">
      <Container className="flex flex-col gap-stack py-stack text-sm text-muted md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}
        </p>
        <ContactDetails settings={settings} />
      </Container>
    </footer>
  )
}
