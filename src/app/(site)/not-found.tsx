import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/layout/Container'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Container className="space-y-stack pt-page-top pb-section">
      <h1 className="text-2xl">Page not found</h1>
      <p>
        <Link href="/projects" className="underline underline-offset-4">
          See our projects
        </Link>
      </p>
    </Container>
  )
}
