'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'

import { gsap, ScrollTrigger } from './gsap'
import { media } from './tokens'
import { useReducedMotion } from './useReducedMotion'

const LenisContext = createContext<() => Lenis | null>(() => null)

/** Devuelve un getter de la instancia de Lenis (null con movimiento reducido). */
export function useLenis() {
  return useContext(LenisContext)
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion()
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)
  const getLenis = useCallback(() => lenisRef.current, [])

  useEffect(() => {
    // Se consulta de nuevo porque durante la hidratación el hook aún devuelve true.
    if (window.matchMedia(media.reducedMotion).matches) return

    const lenis = new Lenis({ autoRaf: false, anchors: true, stopInertiaOnNavigate: true })
    const tick = (time: number) => lenis.raf(time * 1000)

    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    lenisRef.current = lenis

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  // Cada ruta tiene otra altura: hay que recalcular límites y puntos de disparo.
  useEffect(() => {
    lenisRef.current?.resize()
    ScrollTrigger.refresh()
  }, [pathname])

  return <LenisContext value={getLenis}>{children}</LenisContext>
}
