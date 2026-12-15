import type { Metadata } from 'next'

import { ContactSection } from '@/components/sections/ContactSection'
import { FeaturedProjects } from '@/components/sections/home/FeaturedProjects'
import { Hero } from '@/components/sections/home/Hero'
import { IntroPractice } from '@/components/sections/home/IntroPractice'
import { LatestNews } from '@/components/sections/home/LatestNews'
import { FullWidthLink } from '@/components/ui/FullWidthLink'
import { buildMetadata } from '@/lib/metadata'
import { getHomePage, getSiteSettings } from '@/lib/data'

export function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/' })
}

export default async function HomeRoute() {
  const [home, settings] = await Promise.all([getHomePage(), getSiteSettings()])

  return (
    <>
      <Hero {...home.hero} tagline={settings.tagline} />
      <IntroPractice {...home.intro} />
      <FeaturedProjects />
      <FullWidthLink href="/projects" label="View All Projects" />
      <LatestNews />
      <ContactSection />
    </>
  )
}
