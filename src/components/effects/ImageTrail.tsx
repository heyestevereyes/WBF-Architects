'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import type { ImageAsset } from '@/lib/data/types'
import { gsap, useGSAP } from '@/lib/motion/gsap'
import { media } from '@/lib/motion/tokens'
import { useMediaQuery } from '@/lib/motion/useMediaQuery'

type ImageTrailProps = {
  images: ImageAsset[]
  /** Nodos que se reutilizan en ciclo; es también el máximo de fotos distintas. */
  poolSize?: number
  /** Píxeles que debe recorrer el cursor para soltar la siguiente foto. */
  threshold?: number
  /** Ancho CSS de cada foto; el alto sale de su proporción real. */
  imageWidth?: string
}

type Point = { x: number; y: number }

/**
 * La sección empieza justo en el borde inferior de la primera pantalla, y tocar el borde ya cuenta
 * como visible: hace falta que asome al menos un píxel.
 */
const VISIBLE: IntersectionObserverInit = { rootMargin: '0px 0px -1px 0px' }

/** Solo con puntero fino y sin movimiento reducido: en el resto no se monta nada. */
const ENABLED_QUERY = `${media.hover} and ${media.motionOk}`

/**
 * Estela de fotos tras el cursor; la velocidad decide su tamaño y desenfoque. Ocupa el elemento
 * padre (que debe ser `relative`) y escucha el puntero en él, sin capturar eventos.
 */
export function ImageTrail({
  images,
  poolSize = 18,
  threshold = 70,
  imageWidth = 'clamp(120px, 16vw, 220px)',
}: ImageTrailProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const enabled = useMediaQuery(ENABLED_QUERY)
  const [near, setNear] = useState(false)

  // Las fotos se piden cuando la sección empieza a asomar, para no competir con la carga inicial.
  useEffect(() => {
    const root = rootRef.current
    if (!enabled || near || !root) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setNear(true)
    }, VISIBLE)
    observer.observe(root)
    return () => observer.disconnect()
  }, [enabled, near])

  useGSAP(
    () => {
      const root = rootRef.current
      const area = root?.parentElement
      if (!enabled || !near || !root || !area) return

      const nodes = gsap.utils.toArray<HTMLImageElement>('img', root)
      if (nodes.length === 0) return

      let next = 0
      let depth = 0
      let velocity = 0
      // En coordenadas de la ventana: así el scroll no cuenta como movimiento del ratón.
      let previous: Point | null = null
      let placed: Point | null = null

      const reset = () => {
        previous = null
        placed = null
        velocity = 0
      }

      const drop = (from: Point, to: Point) => {
        const node = nodes[next]!
        next = (next + 1) % nodes.length

        const speed = Math.min(velocity, 60)
        const scale = 0.4 + Math.min(speed / 40, 1) * 0.8
        const rect = area.getBoundingClientRect()
        const offsetX = rect.left + node.offsetWidth / 2
        const offsetY = rect.top + node.offsetHeight / 2

        gsap.killTweensOf(node)
        gsap.set(node, {
          x: from.x - offsetX,
          y: from.y - offsetY,
          zIndex: ++depth,
          opacity: 1,
          scale: 0.2,
          filter: `blur(${speed / 6}px)`,
        })
        gsap
          .timeline()
          .to(node, {
            x: to.x - offsetX,
            y: to.y - offsetY,
            scale,
            filter: 'blur(0px)',
            duration: 0.35,
            ease: 'power3.out',
          })
          .to(node, {
            opacity: 0,
            scale: scale * 0.5,
            filter: 'blur(5px)',
            duration: 0.5,
            ease: 'power2.in',
          })
      }

      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return

        const current = { x: event.clientX, y: event.clientY }
        const last = previous
        previous = current
        if (!last || !placed) {
          placed = current
          return
        }

        velocity = velocity * 0.8 + Math.hypot(current.x - last.x, current.y - last.y) * 0.2
        if (Math.hypot(current.x - placed.x, current.y - placed.y) <= threshold) return

        placed = current
        drop(last, current)
      }

      const listen = () => {
        area.addEventListener('pointermove', move, { passive: true })
        area.addEventListener('pointerleave', reset)
      }
      const unlisten = () => {
        area.removeEventListener('pointermove', move)
        area.removeEventListener('pointerleave', reset)
        reset()
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) listen()
        else unlisten()
      }, VISIBLE)
      observer.observe(area)

      // Los tweens nacen en eventos, fuera del contexto de useGSAP: se limpian a mano.
      return () => {
        observer.disconnect()
        unlisten()
        gsap.killTweensOf(nodes)
        gsap.set(nodes, { clearProps: 'transform,opacity,filter,zIndex' })
      }
    },
    { dependencies: [enabled, near, poolSize, threshold], revertOnUpdate: true },
  )

  if (!enabled || images.length === 0) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {near &&
        Array.from({ length: poolSize }, (_, index) => {
          const image = images[index % images.length]!
          return (
            <Image
              key={index}
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="220px"
              loading="eager"
              fetchPriority="low"
              className="absolute top-0 left-0 h-auto opacity-0 will-change-[transform,opacity,filter]"
              style={{ width: imageWidth }}
            />
          )
        })}
    </div>
  )
}
