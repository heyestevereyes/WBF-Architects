'use client'

import Image from 'next/image'

import { useMenu } from './MenuProvider'

const MENU_ID = 'site-menu'

export function MenuButton() {
  const { isOpen, toggle } = useMenu()

  return (
    <>
      <button
        type="button"
        // La etiqueta está en español dentro de un sitio en inglés: así se pronuncia bien.
        lang="es"
        aria-label="Abrir menú"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={toggle}
        className="fixed top-menu-top right-menu-right z-50 grid size-menu cursor-pointer place-items-center rounded-full bg-butter focus-visible:shadow-[0_0_0_7px] focus-visible:shadow-background focus-visible:outline-cream"
      >
        {/* 29.256 de 68px en Figma. */}
        <Image
          src="/icons/menu.svg"
          alt=""
          width={29}
          height={27}
          unoptimized
          className="aspect-[29.256/26.884] h-auto w-[43%]"
        />
      </button>
      {/* Destino de aria-controls hasta que exista el drawer. */}
      <div id={MENU_ID} hidden />
    </>
  )
}
