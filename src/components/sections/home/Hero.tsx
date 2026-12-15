import Link from 'next/link'

import { ContentImage } from '@/components/ui/ContentImage'
import { Monogram } from '@/components/ui/Monogram'
import { ProjectTitle } from '@/components/ui/ProjectTitle'
import { cleanText } from '@/lib/data/text'
import type { HomePage } from '@/lib/data/types'

type HeroProps = HomePage['hero'] & { tagline: string }

/**
 * Tres filas (1fr · auto · 1fr): el monograma queda centrado y el pie de foto vive en su propia
 * fila, así que nunca pueden encimarse.
 */
export function Hero({ heroImage, heroProject, tagline }: HeroProps) {
  return (
    <section className="relative grid h-svh min-h-140 grid-cols-1 grid-rows-[1fr_auto_1fr] overflow-hidden bg-surface short-landscape:min-h-0">
      <ContentImage
        image={heroImage}
        fill
        eager
        // Con object-cover en vertical la foto se pinta mucho más ancha que la pantalla.
        sizes={`max(100vw, ${Math.ceil((heroImage.width / heroImage.height) * 100)}vh)`}
      />
      {/* Solo para que el pie de foto se lea sobre fotos claras. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/30 to-transparent"
      />

      <div className="relative row-start-2 flex flex-col items-center gap-hero-gap px-5 text-cream">
        <h1>
          <Monogram className="block w-monogram" />
        </h1>
        <p className="text-center text-tagline">{tagline}</p>
      </div>

      <Link
        href={`/projects/${cleanText(heroProject.slug)}`}
        className="relative row-start-3 mb-caption-y ml-caption-x flex max-w-[calc(100%-2*var(--spacing-caption-x))] flex-col gap-3 self-end justify-self-start text-white focus-visible:outline-cream"
      >
        <span className="flex flex-col gap-[3px]">
          <span className="text-caption-meta">{heroProject.location}</span>
          <span aria-hidden className="w-caption-rule border-t border-cream" />
        </span>
        <ProjectTitle className="text-caption-title tracking-project">
          {heroProject.title}
        </ProjectTitle>
      </Link>
    </section>
  )
}
