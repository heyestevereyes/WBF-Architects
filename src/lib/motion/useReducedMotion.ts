'use client'

import { useSyncExternalStore } from 'react'

import { media } from './tokens'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(media.reducedMotion)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** En el servidor devuelve true: nada se mueve hasta conocer la preferencia real. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(media.reducedMotion).matches,
    () => true,
  )
}
