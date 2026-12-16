'use client'

import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'

import { Monogram } from '@/components/ui/Monogram'
import { gsap, useGSAP } from '@/lib/motion/gsap'
import { loaderConfig, loaderEntrance } from '@/lib/motion/loaderConfig'
import { useLenis } from '@/lib/motion/MotionProvider'
import { media } from '@/lib/motion/tokens'

import { LOADER_STARTED_FLAG, LOADER_STORAGE_KEY } from './siteLoaderCritical'

// Tiempos en lib/motion/loaderConfig (normal y modo presentación).
const MIN_SECONDS = loaderConfig.minDuration / 1000
const CAP_MS = loaderConfig.maxDuration
const ENTRANCE_SECONDS = loaderEntrance
const { demo } = loaderConfig

/** Marca la sesión como «ya lo vio». En modo presentación no se guarda: el loader sale siempre. */
function rememberSeen() {
  if (!loaderConfig.oncePerSession) return
  try {
    sessionStorage.setItem(LOADER_STORAGE_KEY, '1')
  } catch {}
}

// clip-path no es transform/opacity: es el efecto pedido (revelado del monograma y telón). Todos los
// lados llevan «%»: si un valor no tiene unidad, GSAP interpola sin ella y el navegador descarta el
// valor intermedio (el revelado saltaría de golpe).
const MARK_HIDDEN = 'inset(100% 0% 0% 0%)'
const MARK_SHOWN = 'inset(0% 0% 0% 0%)'
const CURTAIN_CLOSED = 'inset(0% 0% 0% 0%)'
const CURTAIN_OPEN = 'inset(0% 0% 100% 0%)'

type Signal = { cancelled: boolean }

function fontsReady() {
  return document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()
}

function imageReady(image: HTMLImageElement | null) {
  if (!image || image.complete) return Promise.resolve()
  return new Promise<void>((resolve) => {
    image.addEventListener('load', () => resolve(), { once: true })
    image.addEventListener('error', () => resolve(), { once: true })
  })
}

/**
 * El <video> lo monta HeroMedia después de hidratar, así que hay que esperar a que exista. Cuenta
 * como listo con `canplay` (readyState ≥ 3), si el autoplay queda bloqueado o si falla la descarga.
 */
function videoReady(signal: Signal) {
  return new Promise<void>((resolve) => {
    const check = () => {
      if (signal.cancelled) return resolve()
      const video = document.querySelector<HTMLVideoElement>('[data-hero-media] video')
      if (video && (video.readyState >= 3 || video.dataset.blocked || video.error)) return resolve()
      setTimeout(check, 80)
    }
    check()
  })
}

function willPlayVideo() {
  const hero = document.querySelector('[data-hero-media]')
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return (
    !!hero?.hasAttribute('data-has-video') &&
    !window.matchMedia(media.reducedMotion).matches &&
    connection?.saveData !== true
  )
}

/**
 * Loader de pantalla completa de la primera carga de la sesión. Lo pinta el servidor (estilos en
 * siteLoaderCritical) y aquí solo se anima. En la Home el monograma viaja hasta el del hero; en
 * el resto de páginas solo sube el telón. Una única línea de tiempo en pausa: entrada, espera
 * (carga real y tiempo mínimo) y salida.
 */
export function SiteLoader() {
  const pathname = usePathname()
  const getLenis = useLenis()
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useGSAP(
    () => {
      const html = document.documentElement
      const root = rootRef.current
      const panel = panelRef.current
      const mark = markRef.current
      const line = lineRef.current
      // Ya lo vio esta sesión (el script del <head> lo marcó): no hay nada que animar.
      if (html.hasAttribute('data-loaded') || !root || !panel || !mark || !line) return
      // El JS llegó después del tope de 4s y el CSS ya retiró el loader: solo falta dejarlo registrado.
      if (html.hasAttribute('data-loader-late')) {
        html.setAttribute('data-loaded', '')
        rememberSeen()
        queueMicrotask(() => setGone(true))
        return
      }
      ;(window as unknown as Record<string, boolean>)[LOADER_STARTED_FLAG] = true

      const run = (reduced: boolean) => {
        const startedAt = performance.now()
        // Con red lenta el JS llega tarde y el loader (pine vacío) ya llevaba segundos a la vista:
        // ese tiempo cuenta para el mínimo, pero la entrada siempre se completa.
        const paintAt = performance.getEntriesByName('first-paint')[0]?.startTime ?? startedAt
        // Si el JS llega casi sobre el tope no hay tiempo de montar la entrada: salida directa con fundido.
        const quick = reduced || startedAt > CAP_MS - 1000
        const hold = reduced
          ? Math.max(ENTRANCE_SECONDS, MIN_SECONDS - (startedAt - paintAt) / 1000)
          : quick
            ? 0.05
            : Math.max(ENTRANCE_SECONDS, MIN_SECONDS - (startedAt - paintAt) / 1000)
        const signal: Signal = { cancelled: false }
        const main = document.getElementById('main')
        // Solo en la Home hay monograma al que viajar.
        const heroMark =
          pathname === '/' ? document.querySelector<SVGElement>('[data-hero-monogram]') : null
        // Dentro de un contexto con scope, gsap.utils.toArray(selector) buscaría solo dentro del loader.
        const intro = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-intro]'))
        const toHero = !!heroMark

        main?.setAttribute('aria-busy', 'true')

        // Lenis lo crea MotionProvider después de montar los hijos: se reintenta hasta tenerlo.
        let lenisTimer: ReturnType<typeof setTimeout> | undefined
        const stopLenis = () => {
          const lenis = getLenis()
          if (lenis) lenis.stop()
          else if (!signal.cancelled) lenisTimer = setTimeout(stopLenis, 100)
        }
        stopLenis()

        // --- Carga real: cada paso suma una parte de la línea.
        const steps = [
          fontsReady(),
          ...(toHero
            ? [imageReady(document.querySelector<HTMLImageElement>('[data-hero-media] img'))]
            : []),
          ...(toHero && willPlayVideo() ? [videoReady(signal)] : []),
        ]
        let done = 0
        let ready = false
        let atHold = false
        let exiting = false

        // --- Línea de tiempo.
        const tl = gsap.timeline({ paused: true, onComplete: () => setGone(true) })

        const resume = () => {
          if (!ready || !atHold || !tl.paused()) return
          exiting = true
          tl.resume()
        }
        const markReady = () => {
          ready = true
          resume()
        }
        steps.forEach((step) =>
          step.then(() => {
            done += 1
            if (done === steps.length) markReady()
          }),
        )
        // Tope: si algo tarda demasiado el loader sale igual y el sitio sigue cargando detrás.
        const deadline = Math.max(CAP_MS, startedAt + hold * 1000)
        const capTimer = setTimeout(markReady, Math.max(0, deadline - performance.now()))

        const land = () => {
          // Todo en el mismo frame: el monograma del hero aparece y el loader desaparece.
          html.setAttribute('data-loaded', '')
          rememberSeen()
          html.style.backgroundColor = ''
          main?.removeAttribute('aria-busy')
          getLenis()?.start()
        }
        // El fondo pine de <html> (hueco de la barra de scroll) vuelve al de la página al abrirse el telón.
        const fadeBackdrop = (at: number) =>
          tl.to(
            html,
            {
              backgroundColor: getComputedStyle(document.body).backgroundColor,
              duration: 0.5,
              ease: 'none',
            },
            at,
          )

        if (quick) {
          gsap.set(mark, { clipPath: 'none' })
          gsap.set(line, { opacity: 1 })
        } else {
          tl.fromTo(
            mark,
            { clipPath: MARK_HIDDEN },
            { clipPath: MARK_SHOWN, duration: loaderConfig.reveal, ease: 'power3.inOut' },
            0,
          )
          tl.fromTo(
            line,
            { opacity: 0 },
            { opacity: 1, duration: loaderConfig.lineFade, ease: 'none' },
            loaderConfig.lineAt,
          )
        }

        // Aquí espera hasta que la carga termine; `addPause` evita que se rendericen los hijos siguientes.
        tl.addPause(hold, () => {
          atHold = true
          queueMicrotask(resume)
        })
        tl.set(root, { pointerEvents: 'none' }, hold)

        if (quick) {
          tl.to(root, { opacity: 0, duration: 0.4, ease: 'none' }, hold)
          fadeBackdrop(hold)
          tl.call(land, undefined, hold + 0.4)
        } else if (heroMark) {
          // Los valores se miden al empezar la salida, con el layout ya definitivo.
          const target = () => heroMark.getBoundingClientRect()
          const currentScale = () => Number(gsap.getProperty(mark, 'scaleX'))
          const center = () => {
            const rect = root.getBoundingClientRect()
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
          }
          tl.to(line, { opacity: 0, duration: 0.2, ease: 'none' }, hold)
          fadeBackdrop(hold + 0.15)
          tl.to(
            mark,
            {
              x: () => target().left + target().width / 2 - center().x,
              y: () => target().top + target().height / 2 - center().y,
              // offsetWidth redondea (153.6px → 154px) y el monograma no aterrizaría exacto.
              scale: () => target().width / (mark.getBoundingClientRect().width / currentScale()),
              duration: 1.2,
              ease: 'power3.inOut',
            },
            hold,
          )
          tl.fromTo(
            panel,
            { clipPath: CURTAIN_CLOSED },
            { clipPath: CURTAIN_OPEN, duration: 1.1, ease: 'power3.inOut' },
            hold + 0.15,
          )
          tl.call(land, undefined, hold + 1.2)
          tl.fromTo(
            intro,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.1,
              clearProps: 'opacity,transform',
            },
            hold + 1.2,
          )
        } else {
          tl.to([mark, line], { opacity: 0, duration: 0.3, ease: 'none' }, hold)
          fadeBackdrop(hold + 0.15)
          tl.fromTo(
            panel,
            { clipPath: CURTAIN_CLOSED },
            { clipPath: CURTAIN_OPEN, duration: 1.1, ease: 'power3.inOut' },
            hold + 0.15,
          )
          tl.call(land, undefined, hold + 1.25)
        }

        // --- Línea de progreso. Normal: lo real, limitado por el tiempo mínimo y suavizado. Modo
        // presentación: lineal con el tiempo, desde que aparece hasta completarse justo en `hold`.
        const lineStart = quick ? 0 : loaderConfig.lineAt
        const setProgress = gsap.quickSetter(line, 'scaleX')
        let shown = 0
        let last = performance.now()
        const tick = () => {
          const now = performance.now()
          const dt = (now - last) / 1000
          last = now
          const seconds = (now - startedAt) / 1000
          // El paso que falta avanza un poco por su cuenta para que no parezca congelada.
          const creep =
            done < steps.length ? (0.8 / steps.length) * (1 - Math.exp(-seconds / 1.8)) : 0
          const real = Math.min(1, done / steps.length + creep)
          if (demo) {
            shown = exiting
              ? 1
              : gsap.utils.clamp(0, 1, (tl.time() - lineStart) / (hold - lineStart))
            setProgress(shown)
            return
          }
          const goal = exiting ? 1 : Math.min(real, seconds / hold)
          shown += (goal - shown) * (1 - Math.exp(-dt * 6))
          setProgress(shown)
        }
        gsap.ticker.add(tick)

        // Si cambia el tamaño durante el viaje, el destino se vuelve a medir.
        const onResize = () => {
          if (exiting) tl.getTweensOf(mark).forEach((tween) => tween.invalidate())
        }
        window.addEventListener('resize', onResize)

        tl.play()

        return () => {
          signal.cancelled = true
          clearTimeout(capTimer)
          clearTimeout(lenisTimer)
          gsap.ticker.remove(tick)
          window.removeEventListener('resize', onResize)
          main?.removeAttribute('aria-busy')
          getLenis()?.start()
        }
      }

      const mm = gsap.matchMedia()
      mm.add(media.motionOk, () => run(false))
      mm.add(media.reducedMotion, () => run(true))
    },
    { scope: rootRef },
  )

  if (gone) return null

  return (
    <div id="site-loader" ref={rootRef} role="status">
      <div ref={panelRef} data-loader-panel />
      <div data-loader-stage>
        <div ref={markRef} data-loader-mark>
          <Monogram aria-hidden="true" role="presentation" aria-labelledby={undefined} />
        </div>
      </div>
      <div data-loader-line-wrap>
        <div ref={lineRef} data-loader-line />
      </div>
      <span className="sr-only">Loading Watson, Bertram &amp; Fell</span>
    </div>
  )
}
