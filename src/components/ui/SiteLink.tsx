'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'

import { leavesHome, presentationMode } from '@/lib/presentation'

type SiteLinkProps = ComponentProps<typeof Link>

/** Lo que solo entiende `next/link`: un `<a>` normal no debe recibirlo. */
const LINK_ONLY_PROPS = [
  'href',
  'target',
  'rel',
  'onClick',
  'prefetch',
  'replace',
  'scroll',
  'shallow',
  'passHref',
  'legacyBehavior',
  'locale',
]

/**
 * `next/link` que en modo presentación apunta a `#` si el destino es otra página que no es la home.
 * Sigue siendo un enlace en todo (cursor, hover, foco, estilos y su `onClick`, p. ej. cerrar el
 * menú), pero no navega ni mueve el scroll. Los enlaces a la home, a anclas y los externos no cambian.
 */
export function SiteLink({ className, ...props }: SiteLinkProps) {
  if (!(presentationMode && leavesHome(props.href))) {
    return <Link className={className} {...props} />
  }

  const { onClick } = props
  const rest: Record<string, unknown> = { ...props }
  for (const name of LINK_ONLY_PROPS) delete rest[name]

  return (
    <a
      {...(rest as ComponentProps<'a'>)}
      href="#"
      className={className}
      onClick={(event) => {
        event.preventDefault()
        onClick?.(event)
      }}
    />
  )
}
