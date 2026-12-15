/** Espejo en JS de los tokens de movimiento de globals.css. Duraciones en segundos (GSAP). */
export const duration = {
  instant: 0.15,
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  slower: 1.4,
} as const

/** Curvas Bézier, registradas en GSAP como "wbf.out", "wbf.inOut" y "wbf.standard". */
export const bezier = {
  out: '0.16, 1, 0.3, 1',
  inOut: '0.76, 0, 0.24, 1',
  standard: '0.4, 0, 0.2, 1',
} as const

export const media = {
  reducedMotion: '(prefers-reduced-motion: reduce)',
  /** Envolver toda animación en gsap.matchMedia().add(media.motionOk, …). */
  motionOk: '(prefers-reduced-motion: no-preference)',
  /** Dispositivos con puntero preciso; el resto necesita la alternativa táctil. */
  hover: '(hover: hover) and (pointer: fine)',
} as const
