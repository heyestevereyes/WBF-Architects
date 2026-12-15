'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type Menu = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

const MenuContext = createContext<Menu | null>(null)

/** Estado del menú del sitio. El drawer (todavía sin construir) lo consumirá con useMenu(). */
export function MenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((value) => !value), [])
  const menu = useMemo(() => ({ isOpen, open, close, toggle }), [isOpen, open, close, toggle])

  return <MenuContext value={menu}>{children}</MenuContext>
}

export function useMenu() {
  const menu = useContext(MenuContext)
  if (!menu) throw new Error('useMenu debe usarse dentro de <MenuProvider>')
  return menu
}
