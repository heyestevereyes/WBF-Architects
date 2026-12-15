import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/layout/Footer'
import { MenuButton } from '@/components/layout/MenuButton'
import { MenuProvider } from '@/components/layout/MenuProvider'
import { PreviewMode } from '@/components/layout/PreviewMode'
import { fontDisplay, fontSans } from '@/fonts'
import { MotionProvider } from '@/lib/motion/MotionProvider'
import { getSiteSettings } from '@/lib/data'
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
  const settings = await getSiteSettings()
  const preview = await isPreview()

  return (
    <html lang="en" className={`${fontSans.variable} ${fontDisplay.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only rounded-sm bg-accent px-4 py-3 text-background focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
        <MotionProvider>
          <MenuProvider>
            <MenuButton />
            <main id="main" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer settings={settings} />
          </MenuProvider>
        </MotionProvider>
        {preview && <PreviewMode />}
      </body>
    </html>
  )
}
