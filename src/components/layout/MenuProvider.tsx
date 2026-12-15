'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react'

type Menu = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
  /** El botón de menú: el drawer anima sus líneas y le devuelve el foco al cerrarse. */
  buttonRef: RefObject<HTMLButtonElement | null>
}

const MenuContext = createContext<Menu | null>(null)

/** Estado del menú del sitio: lo comparten MenuButton y SideDrawer. */
export function MenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((value) => !value), [])
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menu = useMemo(
    () => ({ isOpen, open, close, toggle, buttonRef }),
    [isOpen, open, close, toggle],
  )

  return <MenuContext value={menu}>{children}</MenuContext>
}

export function useMenu() {
  const menu = useContext(MenuContext)
  if (!menu) throw new Error('useMenu debe usarse dentro de <MenuProvider>')
  return menu
}
