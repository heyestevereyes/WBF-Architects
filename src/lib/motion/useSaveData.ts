'use client'

import { useSyncExternalStore } from 'react'

type Connection = EventTarget & { saveData?: boolean }

// Network Information API: solo Chromium; en el resto es undefined y se considera "sin ahorro".
const connection = () => (navigator as Navigator & { connection?: Connection }).connection

function subscribe(onChange: () => void) {
  const current = connection()
  current?.addEventListener('change', onChange)
  return () => current?.removeEventListener('change', onChange)
}

/** En el servidor devuelve true: nada pesado se carga hasta conocer la preferencia real. */
export function useSaveData() {
  return useSyncExternalStore(
    subscribe,
    () => connection()?.saveData === true,
    () => true,
  )
}
