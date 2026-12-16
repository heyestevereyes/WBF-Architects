'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import { ContentImage } from '@/components/ui/ContentImage'
import type { HeroVideo, ImageAsset, VideoSource } from '@/lib/data/types'
import { gsap, useGSAP } from '@/lib/motion/gsap'
import { useReducedMotion } from '@/lib/motion/useReducedMotion'
import { useSaveData } from '@/lib/motion/useSaveData'

type Props = {
  /** Foto del hero: respaldo y lo que se ve mientras el video carga. */
  image: ImageAsset
  video?: HeroVideo
  sizes: string
}

/**
 * Fondo del hero. La foto se sirve siempre (es la imagen LCP) y el video se monta encima solo
 * cuando debe reproducirse: sin movimiento reducido ni ahorro de datos. Mientras no haya video
 * reproduciéndose (carga, autoplay bloqueado, pausa del navegador) la foto sigue visible.
 */
export function HeroMedia({ image, video, sizes }: Props) {
  const reducedMotion = useReducedMotion()
  const saveData = useSaveData()

  return (
    // SiteLoader consulta estos atributos para saber qué esperar antes de abrir el telón.
    <div data-hero-media data-has-video={video ? '' : undefined} className="absolute inset-0">
      <ContentImage image={image} fill eager sizes={sizes} />
      {video && !reducedMotion && !saveData && <HeroVideoLayer video={video} />}
    </div>
  )
}

/**
 * `media` en <source> no lo respeta Chrome dentro de <video>, así que se evalúa aquí. La clave
 * devuelta cambia con el viewport: al cruzar 1024px se monta otro <video> con su fuente.
 */
function useMatchingSources(sources: VideoSource[]) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const lists = sources.flatMap(({ media }) => (media ? [window.matchMedia(media)] : []))
      lists.forEach((list) => list.addEventListener('change', onChange))
      return () => lists.forEach((list) => list.removeEventListener('change', onChange))
    },
    [sources],
  )
  const key = useSyncExternalStore(
    subscribe,
    () =>
      sources
        .flatMap(({ media }, index) => (!media || window.matchMedia(media).matches ? [index] : []))
        .join(','),
    () => '',
  )

  return { key, matching: key ? key.split(',').map((index) => sources[Number(index)]!) : [] }
}

function HeroVideoLayer({ video }: { video: HeroVideo }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { key, matching } = useMatchingSources(video.sources)
  // `paused` es la decisión de la persona (o un autoplay bloqueado); `inView` la del scroll.
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)

  const { contextSafe } = useGSAP({ scope: wrapperRef })
  // Esta capa no se monta con movimiento reducido, así que el fundido no necesita matchMedia.
  const reveal = contextSafe((element: HTMLVideoElement) => {
    gsap.to(element, { opacity: 1, duration: 0.6, ease: 'power1.inOut' })
  })

  // Ahorra batería y CPU: el video solo corre mientras el hero se ve.
  useEffect(() => {
    const element = videoRef.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry!.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [key])

  useEffect(() => {
    const element = videoRef.current
    if (!element) return

    if (paused || !inView) {
      element.pause()
      return
    }
    element.play().catch((error: unknown) => {
      // Autoplay bloqueado (p. ej. ahorro de batería en iOS): se queda la foto y el botón ofrece "Play".
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        // SiteLoader lo lee: con el autoplay bloqueado el video nunca llegará a `canplay`.
        element.dataset.blocked = 'true'
        setPaused(true)
      }
    })
  }, [key, paused, inView])

  if (matching.length === 0) return null

  const toggle = () => {
    // play() va aquí, dentro del gesto, porque iOS solo lo permite así.
    if (paused) {
      videoRef.current?.play().catch(() => {})
      setPaused(false)
    } else {
      setPaused(true)
    }
  }

  return (
    <div ref={wrapperRef}>
      <video
        // La clave remonta el elemento al cambiar de fuente.
        key={key}
        ref={videoRef}
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="metadata"
        poster={video.poster.src}
        onPlaying={(event) => {
          const element = event.currentTarget
          if (element.dataset.revealed) return
          element.dataset.revealed = 'true'
          reveal(element)
        }}
        className="absolute inset-0 size-full object-cover opacity-0"
      >
        {matching.map(({ src, type }) => (
          <source key={src} src={src} type={type} />
        ))}
      </video>

      {/* 44px de área táctil con el icono de 16px centrado; se alinea con la línea del título del pie de foto. */}
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        className="absolute right-[calc(var(--spacing-caption-x)-0.875rem)] bottom-[calc(var(--spacing-caption-y)+0.65*var(--text-caption-title)-1.375rem)] z-10 grid size-11 cursor-pointer place-items-center text-cream focus-visible:outline-cream"
      >
        <svg aria-hidden viewBox="0 0 16 16" className="size-4 fill-current">
          {paused ? (
            <path d="M3 1.5v13L14 8z" />
          ) : (
            <>
              <rect x="2.5" y="1.5" width="3.5" height="13" />
              <rect x="10" y="1.5" width="3.5" height="13" />
            </>
          )}
        </svg>
      </button>
    </div>
  )
}
