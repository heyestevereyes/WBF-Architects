import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import { MenuButton } from '@/components/layout/MenuButton'
import { MenuProvider } from '@/components/layout/MenuProvider'
import { PreviewMode } from '@/components/layout/PreviewMode'
import { SideDrawer } from '@/components/layout/SideDrawer'
import { SiteLoader } from '@/components/layout/SiteLoader'
import {
  loaderCriticalCss,
  loaderHeadScript,
  loaderNoscriptCss,
} from '@/components/layout/siteLoaderCritical'
import { phoneHref } from '@/components/ui/ContactDetails'
import { fontDisplay, fontSans } from '@/fonts'
import { MotionProvider } from '@/lib/motion/MotionProvider'
import { getNavigation, getSiteSettings } from '@/lib/data'
import { isPreview } from '@/lib/data/preview'
import { cleanText } from '@/lib/data/text'
import { buildMetadata } from '@/lib/metadata'
import { siteConfig } from '@/lib/site'
import '@/styles/globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const home = await buildMetadata({ path: '/' })
  const settings = await getSiteSettings()

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: cleanText(settings.seoTitle ?? siteConfig.name),
      template: `%s | ${siteConfig.name}`,
    },
    description: home.description,
    openGraph: home.openGraph,
  }
}

export const viewport: Viewport = { themeColor: '#111110', colorScheme: 'dark' }

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, navigation] = await Promise.all([getSiteSettings(), getNavigation()])
  const preview = await isPreview()
  const { contactEmail, phone, phoneLink, address, instagramUrl, linkedinUrl } = settings
  // Iconos de Figma: 19.8px y 15.7px sobre un texto de 15.7px.
  const socials = [
    { name: 'Instagram', url: instagramUrl, icon: '/icons/instagram-butter.svg', size: '1.264em' },
    { name: 'LinkedIn', url: linkedinUrl, icon: '/icons/linkedin-butter.svg', size: '1em' },
  ].flatMap(({ url, ...social }) => (url ? [{ ...social, href: cleanText(url) }] : []))

  return (
    // suppressHydrationWarning: el script del <head> añade data-loaded a <html> antes de hidratar.
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: loaderCriticalCss }} />
        <script dangerouslySetInnerHTML={{ __html: loaderHeadScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: loaderNoscriptCss }} />
        </noscript>
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only rounded-sm bg-accent px-4 py-3 text-background focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteLoader />
          <MenuProvider>
            <MenuButton />
            <SideDrawer
              navigation={navigation}
              socials={socials}
              contact={{
                email: cleanText(contactEmail),
                phone,
                phoneHref: phone ? phoneHref(phone, phoneLink) : undefined,
                address,
              }}
            />
            <main id="main" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer settings={settings} navigation={navigation} />
          </MenuProvider>
        </MotionProvider>
        {preview && <PreviewMode />}
      </body>
    </html>
  )
}
