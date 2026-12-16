import type { CSSProperties } from 'react'

import { SiteLink } from './SiteLink'

type FullWidthLinkProps = {
  href: string
  label: string
  /** Color CSS, mejor un token: 'var(--color-forest)'. */
  background?: string
  /** Color CSS del texto y del outline de foco. */
  color?: string
}

/** Enlace en forma de franja a todo el ancho. El hover aclara el fondo que reciba. */
export function FullWidthLink({
  href,
  label,
  background = 'var(--color-pine)',
  color = 'var(--color-butter)',
}: FullWidthLinkProps) {
  return (
    <SiteLink
      href={href}
      style={{ '--banner-bg': background, '--banner-fg': color } as CSSProperties}
      className="flex w-full items-center justify-center bg-(--banner-bg) px-wide-gutter py-banner-y text-center text-(--banner-fg) transition-colors duration-(--duration-fast) hover:bg-[color-mix(in_srgb,var(--banner-bg),white_8%)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--banner-fg)"
    >
      {/* Ajuste óptico: Figma coloca Ashcroft más abajo dentro de su línea que el navegador. */}
      <span className="relative top-[0.1em] font-display text-banner font-light text-balance uppercase">
        {label}
      </span>
    </SiteLink>
  )
}
