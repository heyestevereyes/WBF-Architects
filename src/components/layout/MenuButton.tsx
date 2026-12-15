'use client'

import { useMenu } from './MenuProvider'

/*
 * Las tres líneas replican /icons/menu.svg (29.256×26.884, trazo de 4.744): cada una mide
 * 17.647 % del alto del icono y están a 0 %, 41.176 % y 82.353 %. SideDrawer las convierte en una X.
 */
const line = 'absolute left-0 h-[17.647%] w-full bg-pine'

export function MenuButton() {
  const { isOpen, toggle, buttonRef } = useMenu()

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="site-menu"
      onClick={toggle}
      className="fixed top-menu-top right-menu-right z-50 grid size-menu cursor-pointer place-items-center rounded-full bg-butter focus-visible:shadow-[0_0_0_7px] focus-visible:shadow-background focus-visible:outline-cream"
    >
      {/* 29.256 de 68px en Figma. */}
      <span aria-hidden className="relative block aspect-[29.256/26.884] w-[43%]">
        <span data-menu-line className={`${line} top-0`} />
        <span data-menu-line className={`${line} top-[41.176%]`} />
        <span data-menu-line className={`${line} top-[82.353%]`} />
      </span>
    </button>
  )
}
