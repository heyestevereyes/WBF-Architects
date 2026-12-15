'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { ContentImage } from '@/components/ui/ContentImage'
import type { ImageAsset } from '@/lib/data/types'
import { gsap, useGSAP } from '@/lib/motion/gsap'
import { media } from '@/lib/motion/tokens'
import { useMediaQuery } from '@/lib/motion/useMediaQuery'

type Trio = [ImageAsset, ImageAsset, ImageAsset]

type HoverRevealProps = {
  thumbnail: ImageAsset
  images: Trio
  eager?: boolean
}

/** Huecos A, B y C, en % del área del thumbnail (medidos en la tarjeta de Figma). */
const SLOTS = [
  'top-0 left-0 z-3 h-[85.7%] w-[34.5%]',
  'top-[29.6%] left-[15.7%] z-2 h-[70.4%] w-[70.3%]',
  'top-0 left-[65.3%] z-1 h-[87.4%] w-[34.7%]',
]

/** Cuánto del camino hacia el centro del área se desplaza cada foto antes de entrar. */
const GATHER = 0.7

/**
 * La foto más apaisada va al hueco central (en empate, la segunda) y las otras dos a los lados,
 * conservando su orden.
 */
function arrange(images: Trio): ImageAsset[] {
  const ratios = images.map(({ width, height }) => width / height)
  const widest = Math.max(...ratios)
  const center = ratios[1] === widest ? 1 : ratios.indexOf(widest)
  const [left, right] = images.filter((_, index) => index !== center)
  return [left!, images[center]!, right!]
}

/**
 * Thumbnail que, al pasar el ratón o enfocar el enlace que lo contiene, da paso a tres fotos
 * dentro de la misma área. Ocupa el elemento padre, que debe ser `relative`.
 */
export function HoverReveal({ thumbnail, images, eager }: HoverRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const enabled = useMediaQuery(media.hover)
  const [near, setNear] = useState(false)

  // Las fotos se piden antes de que la tarjeta entre en pantalla, y solo si hay hover real.
  useEffect(() => {
    const root = rootRef.current
    if (!enabled || near || !root) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true)
      },
      { rootMargin: '50% 0px' },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [enabled, near])

  useGSAP(
    () => {
      const root = rootRef.current
      const link = root?.closest('a')
      if (!enabled || !near || !root || !link) return

      const select = gsap.utils.selector(root)
      const cover = select<HTMLElement>('[data-reveal-thumbnail]')[0]!
      const slots = select<HTMLElement>('[data-reveal-slot]')
      const photos = select<HTMLImageElement>('[data-reveal-slot] img')

      gsap.matchMedia().add({ motion: media.motionOk, reduced: media.reducedMotion }, (context) => {
        const reduced = Boolean(context.conditions?.reduced)
        let timeline: gsap.core.Timeline | undefined
        let hovered = link.matches(':hover')
        let focused = link.matches(':focus-visible')

        // Nunca se abre con fotos a medio cargar: si faltan, se abrirá al llegar la última.
        const loaded = () => photos.every((photo) => photo.complete && photo.naturalWidth > 0)

        const sync = () => {
          if (!hovered && !focused) {
            timeline?.timeScale(reduced ? 1 : 1.6).reverse()
          } else if (loaded()) {
            timeline?.timeScale(1).play()
          }
        }

        const offset = (slot: Element, axis: 'x' | 'y') => {
          const el = slot as HTMLElement
          const distance =
            axis === 'x'
              ? root.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2)
              : root.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2)
          return distance * GATHER
        }

        // Se reconstruye al cambiar de tamaño, conservando el punto en el que iba.
        const build = () => {
          const progress = timeline?.progress() ?? 0
          timeline?.kill()
          timeline = gsap.timeline({ paused: true })

          if (reduced) {
            const fade = { duration: 0.2, ease: 'none' }
            timeline
              .fromTo(cover, { opacity: 1 }, { opacity: 0, ...fade }, 0)
              .fromTo(slots, { opacity: 0 }, { opacity: 1, ...fade }, 0)
          } else {
            timeline
              .fromTo(
                cover,
                { opacity: 1, scale: 1 },
                { opacity: 0, scale: 0.94, duration: 0.45, ease: 'power3.out' },
                0,
              )
              .fromTo(
                slots,
                {
                  opacity: 0,
                  scale: 0.5,
                  x: (_, slot: Element) => offset(slot, 'x'),
                  y: (_, slot: Element) => offset(slot, 'y'),
                },
                {
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  duration: 0.8,
                  ease: 'power3.out',
                  stagger: 0.07,
                },
                0,
              )
          }
          timeline.progress(progress)
        }

        let size = ''
        const rebuildOnResize = () => {
          const next = `${root.offsetWidth}x${root.offsetHeight}`
          if (next === size) return
          size = next
          build()
          sync()
        }
        rebuildOnResize()
        const resize = new ResizeObserver(rebuildOnResize)
        resize.observe(root)

        const enter = () => {
          hovered = true
          sync()
        }
        const leave = () => {
          hovered = false
          sync()
        }
        const focus = () => {
          // Solo el foco de teclado: un clic no debe dejar la tarjeta abierta.
          focused = link.matches(':focus-visible')
          sync()
        }
        const blur = () => {
          focused = false
          sync()
        }

        link.addEventListener('mouseenter', enter)
        link.addEventListener('mouseleave', leave)
        link.addEventListener('focus', focus)
        link.addEventListener('blur', blur)
        // `load` no burbujea: se recoge en fase de captura.
        root.addEventListener('load', sync, true)

        // La timeline se rehace fuera del contexto de GSAP, así que se limpia a mano.
        return () => {
          resize.disconnect()
          link.removeEventListener('mouseenter', enter)
          link.removeEventListener('mouseleave', leave)
          link.removeEventListener('focus', focus)
          link.removeEventListener('blur', blur)
          root.removeEventListener('load', sync, true)
          timeline?.kill()
          gsap.set([cover, ...slots], { clearProps: 'transform,opacity' })
        }
      })
    },
    { scope: rootRef, dependencies: [enabled, near], revertOnUpdate: true },
  )

  return (
    <div ref={rootRef} className="absolute inset-0">
      <div
        data-reveal-thumbnail
        className={`absolute inset-0 ${enabled ? 'will-change-[transform,opacity]' : ''}`}
      >
        <ContentImage image={thumbnail} fill eager={eager} sizes="(min-width: 768px) 45vw, 92vw" />
      </div>

      {enabled &&
        near &&
        arrange(images).map((image, index) => (
          <div
            key={image.src}
            data-reveal-slot
            aria-hidden="true"
            className={`absolute opacity-0 will-change-[transform,opacity] ${SLOTS[index]}`}
          >
            <Image
              src={image.src}
              alt=""
              fill
              // 65vw: una ventana estrecha con ratón también tiene hover y con 1px saldría borrosa.
              sizes="(min-width: 768px) 32vw, 65vw"
              loading="eager"
              fetchPriority="low"
              className="object-cover"
              style={{
                objectPosition: `${image.focalPoint.x * 100}% ${image.focalPoint.y * 100}%`,
              }}
            />
          </div>
        ))}
    </div>
  )
}
