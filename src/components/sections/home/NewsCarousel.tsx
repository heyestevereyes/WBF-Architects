'use client'

import useEmblaCarousel from 'embla-carousel-react'
import type { ReactNode } from 'react'

import { CarouselArrows } from '@/components/ui/CarouselArrows'
import { useReducedMotion } from '@/lib/motion/useReducedMotion'

type NewsCarouselProps = {
  heading: ReactNode
  /** Un <li> por diapositiva. */
  children: ReactNode
}

export function NewsCarousel({ heading, children }: NewsCarouselProps) {
  const [viewportRef, carousel] = useEmblaCarousel({ loop: true, align: 'start', dragFree: false })
  // Con movimiento reducido las flechas saltan sin desplazamiento.
  const reducedMotion = useReducedMotion()

  return (
    <>
      <div className="flex items-center justify-between gap-4 px-news-gutter">
        {heading}
        <CarouselArrows
          previousLabel="Previous news"
          nextLabel="Next news"
          onPrevious={() => carousel?.scrollPrev(reducedMotion)}
          onNext={() => carousel?.scrollNext(reducedMotion)}
        />
      </div>

      {/* Empieza en el gutter y llega al borde derecho: a la izquierda no asoman tarjetas. */}
      <div ref={viewportRef} className="mt-news-head ml-news-gutter overflow-hidden">
        {/* El hueco va como padding de cada <li>: así Embla lo respeta al cerrar el bucle. */}
        <ul className="-ml-news-gap flex cursor-grab touch-pan-y touch-pinch-zoom select-none active:cursor-grabbing">
          {children}
        </ul>
      </div>
    </>
  )
}
