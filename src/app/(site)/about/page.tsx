import type { Metadata } from 'next'

import { Container } from '@/components/layout/Container'
import { RichText } from '@/components/ui/RichText'
import { ContentImage } from '@/components/ui/ContentImage'
import { buildMetadata } from '@/lib/metadata'
import { getAboutPage } from '@/lib/data'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ title: 'About', path: '/about' })
}

export default async function AboutRoute() {
  const page = await getAboutPage()

  return (
    <Container className="space-y-stack pt-page-top pb-section">
      <header>
        <h1 className="text-display">{page.title}</h1>
        {page.intro && <p className="mt-stack max-w-prose text-lg">{page.intro}</p>}
      </header>
      {page.image && (
        <ContentImage image={page.image} eager sizes="(min-width: 1600px) 1480px, 100vw" />
      )}
      {page.body && <RichText value={page.body} />}
    </Container>
  )
}
