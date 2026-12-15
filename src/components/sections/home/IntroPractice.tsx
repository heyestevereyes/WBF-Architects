import { ImageTrail } from '@/components/effects/ImageTrail'
import { getProjectImages } from '@/lib/data'
import type { HomePage } from '@/lib/data/types'
import { shuffle } from '@/lib/shuffle'

type IntroPracticeProps = HomePage['intro']

/**
 * La primera fila reserva al menos el aire de Figma sobre el texto y crece si la etiqueta lo
 * necesita, así que nunca se enciman.
 */
export async function IntroPractice({ label, paragraphs }: IntroPracticeProps) {
  const images = shuffle(await getProjectImages())

  return (
    <section
      aria-labelledby="intro-practice-label"
      className="relative grid grid-cols-1 grid-rows-[minmax(var(--spacing-intro-top),auto)_auto] bg-paper pb-intro-bottom text-rust"
    >
      <h2
        id="intro-practice-label"
        className="self-start justify-self-end pt-label-top pr-label-right pb-4 pl-label-right font-sans text-section-label font-normal"
      >
        {label}
      </h2>
      <div className="w-9/10 space-y-[1.2em] justify-self-center font-display text-intro font-light uppercase">
        {paragraphs.map((paragraph) => (
          // Ancho y corte de línea de Figma (sin el "pretty" global en escritorio).
          <p key={paragraph} className="mx-auto max-w-intro lg:text-wrap">
            {paragraph}
          </p>
        ))}
      </div>
      <ImageTrail images={images} />
    </section>
  )
}
