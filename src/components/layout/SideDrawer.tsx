'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { SiteLink } from '@/components/ui/SiteLink'
import type { NavLink } from '@/lib/data/types'
import { gsap, useGSAP } from '@/lib/motion/gsap'
import { useLenis } from '@/lib/motion/MotionProvider'
import { media } from '@/lib/motion/tokens'

import { useMenu } from './MenuProvider'

export type DrawerSocial = {
  name: string
  href: string
  icon: string
  /** Tamaño del icono en em respecto al texto (los de Figma miden 19.8px y 15.7px sobre 15.7px). */
  size: string
}

export type DrawerContact = {
  email: string
  phone?: string
  /** Valor ya limpio para `tel:`. */
  phoneHref?: string
  address?: string
}

type Props = {
  navigation: NavLink[]
  socials: DrawerSocial[]
  contact: DrawerContact
}

/** Abre y cierra el drawer y el icono del botón; cada modo de movimiento lo implementa a su manera. */
type Controller = { open: () => void; close: () => void }

// Con altura de 17.647 % del icono, el centro de la primera línea (8.82 %) está a 2.333 alturas del centro.
const LINE_SHIFT = 233.333

const contactLine =
  'inline-flex items-center underline decoration-transparent underline-offset-[0.2em] transition-[text-decoration-color] duration-[250ms] hover:decoration-current focus-visible:decoration-current focus-visible:outline-butter pointer-coarse:min-h-11'

/**
 * Menú lateral. Lo abre MenuButton (estado en MenuProvider). Una sola línea de tiempo en pausa
 * mueve el panel y su contenido: se reproduce al abrir y va hacia atrás al cerrar, así que un clic
 * a mitad de camino invierte desde donde esté. El icono del botón tiene su propia línea de tiempo,
 * que arranca a la vez: dentro de la misma, al cerrar empezaría a deshacerse casi medio segundo
 * tarde, cuando el panel ya casi se ha ido.
 */
export function SideDrawer({ navigation, socials, contact }: Props) {
  const { isOpen, close, buttonRef } = useMenu()
  const pathname = usePathname()
  const getLenis = useLenis()
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const controller = useRef<Controller | null>(null)
  const isOpenRef = useRef(isOpen)
  const wasOpen = useRef(false)

  useEffect(() => {
    isOpenRef.current = isOpen
  }, [isOpen])

  useGSAP(
    () => {
      const root = rootRef.current
      const panel = panelRef.current
      const button = buttonRef.current
      if (!root || !panel || !button) return

      const lines = gsap.utils.toArray<HTMLElement>('[data-menu-line]', button)
      const [top, middle, bottom] = lines
      if (!top || !middle || !bottom) return
      const links = gsap.utils.toArray<HTMLElement>('[data-drawer-link]', panel)
      const blocks = gsap.utils.toArray<HTMLElement>('[data-drawer-fade]', panel)

      // Oculto de verdad al terminar (display none): ni teclado ni lector de pantalla llegan al panel cerrado.
      // Con display, a diferencia de visibility, el foco funciona en el mismo instante en que se muestra.
      const hide = () => {
        root.style.display = 'none'
      }
      const show = () => {
        root.style.display = 'block'
      }

      const mm = gsap.matchMedia()

      mm.add(media.motionOk, () => {
        const drawer = gsap
          .timeline({ paused: true, onReverseComplete: hide })
          .fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.7, ease: 'power3.inOut' }, 0)
          .from(links, { y: 24, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'power3.out' }, 0.3)
          .from(blocks, { opacity: 0, duration: 0.35, stagger: 0.08, ease: 'power3.out' }, 0.5)

        const icon = gsap
          .timeline({ paused: true, defaults: { duration: 0.45, ease: 'power3.inOut' } })
          .to(top, { yPercent: LINE_SHIFT, rotation: 45 }, 0)
          .to(middle, { opacity: 0, scaleX: 0 }, 0)
          .to(bottom, { yPercent: -LINE_SHIFT, rotation: -45 }, 0)

        controller.current = {
          open: () => {
            show()
            drawer.timeScale(1).play()
            icon.timeScale(1).play()
          },
          close: () => {
            drawer.timeScale(1.3).reverse()
            icon.timeScale(1.3).reverse()
          },
        }

        if (isOpenRef.current) {
          show()
          drawer.progress(1)
          icon.progress(1)
        }

        return () => {
          controller.current = null
        }
      })

      // Sin movimiento: el panel aparece con un fundido corto y el icono cambia de golpe.
      mm.add(media.reducedMotion, () => {
        const drawer = gsap
          .timeline({ paused: true, onReverseComplete: hide })
          .fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' })

        const setIcon = (open: boolean) => {
          gsap.set(top, { yPercent: open ? LINE_SHIFT : 0, rotation: open ? 45 : 0 })
          gsap.set(middle, { opacity: open ? 0 : 1, scaleX: open ? 0 : 1 })
          gsap.set(bottom, { yPercent: open ? -LINE_SHIFT : 0, rotation: open ? -45 : 0 })
        }

        controller.current = {
          open: () => {
            show()
            drawer.timeScale(1).play()
            setIcon(true)
          },
          close: () => {
            drawer.reverse()
            setIcon(false)
          },
        }

        if (isOpenRef.current) {
          show()
          drawer.progress(1)
          setIcon(true)
        }

        return () => {
          controller.current = null
        }
      })
    },
    { scope: rootRef },
  )

  // Abrir y cerrar: animación y foco.
  useEffect(() => {
    if (isOpen === wasOpen.current) return
    wasOpen.current = isOpen

    const panel = panelRef.current
    const button = buttonRef.current
    if (!panel || !button) return

    if (isOpen) {
      controller.current?.open()
      panel.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })
      return
    }

    controller.current?.close()
    // Si el foco estaba dentro del panel (o se perdió al pulsar fuera), vuelve al botón.
    const active = document.activeElement
    if (!active || active === document.body || panel.contains(active)) {
      button.focus({ preventScroll: true })
    }
  }, [isOpen, buttonRef])

  // Cada navegación cierra el menú.
  useEffect(() => {
    close()
  }, [pathname, close])

  // Con el menú abierto la página de detrás no se desplaza.
  useEffect(() => {
    if (!isOpen) return

    const lenis = getLenis()
    lenis?.stop()
    document.body.style.overflow = 'hidden'

    return () => {
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [isOpen, getLenis])

  // Escape cierra y el Tab da la vuelta entre el panel y el botón, que queda por encima.
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      const button = buttonRef.current
      if (!panel || !button) return

      const items = [...panel.querySelectorAll<HTMLElement>('a[href]'), button]
      const index = items.indexOf(document.activeElement as HTMLElement)
      const step = event.shiftKey ? -1 : 1
      const next = index === -1 ? 0 : (index + step + items.length) % items.length

      event.preventDefault()
      items[next]?.focus()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close, buttonRef])

  // El ::after amplía el área de toque a 44px aunque la línea mida menos (32px de fuente en móviles bajos).
  // Figma dibuja Ashcroft 5px más abajo que el navegador (0.104em); el texto de las redes lleva allí un
  // espacio delante, por eso el hueco entre icono y texto es de 0.375em y no de los 2px que mide el auto layout.
  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <div ref={rootRef} className="fixed inset-0 z-40 hidden">
      {/* Fondo transparente: un clic fuera del panel cierra el menú. */}
      <div aria-hidden onClick={close} className="absolute inset-0" />

      <div
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        // Lenis no debe interceptar la rueda: si el contenido no cabe, el panel se desplaza solo.
        data-lenis-prevent
        className="@container absolute inset-y-0 right-0 w-full overflow-y-auto overscroll-contain bg-pine text-butter sm:w-drawer"
      >
        <div className="flex min-h-full flex-col px-drawer-x pt-drawer-top pb-9">
          <nav aria-label="Main">
            <ul className="flex flex-col items-start gap-drawer-gap">
              {navigation.map(({ label, href }) => (
                <li key={href} data-drawer-link>
                  <SiteLink
                    href={href}
                    onClick={close}
                    aria-current={isCurrent(href) ? 'page' : undefined}
                    className="group relative top-[0.104em] block font-display text-drawer-nav font-light uppercase after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 focus-visible:outline-butter"
                  >
                    {/* El desplazamiento va en el hijo: el <li> ya lo mueve GSAP al aparecer. */}
                    <span className="block transition-transform duration-300 ease-out group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none">
                      {label}
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <ul
              data-drawer-fade
              className="mt-[calc(var(--spacing-drawer-social)-0.3125rem)] -mb-1.5 flex flex-wrap gap-x-[2.167em] text-drawer-social"
            >
              {socials.map(({ name, href, icon, size }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-[0.375em] leading-[2.085] underline decoration-transparent underline-offset-[0.2em] transition-[text-decoration-color] duration-[250ms] hover:decoration-current focus-visible:decoration-current focus-visible:outline-butter"
                  >
                    <Image
                      src={icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      style={{ width: size, height: size }}
                    />
                    {name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}

          <address
            data-drawer-fade
            className="mt-auto flex flex-col gap-2 pt-10 text-drawer-contact not-italic pointer-coarse:gap-0"
          >
            <a href={`mailto:${contact.email}`} className={`${contactLine} self-start`}>
              {contact.email}
            </a>
            {contact.phone && (
              <a href={`tel:${contact.phoneHref}`} className={`${contactLine} self-start`}>
                {contact.phone}
              </a>
            )}
            {contact.address && <p className="pointer-coarse:py-2.5">{contact.address}</p>}
          </address>
        </div>
      </div>
    </div>
  )
}
