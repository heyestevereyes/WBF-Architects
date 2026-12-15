'use client'

// Importa GSAP siempre desde aquí para garantizar que los plugins estén registrados.
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { bezier, duration } from './tokens'

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase)

for (const [name, curve] of Object.entries(bezier)) {
  CustomEase.create(`wbf.${name}`, curve)
}

gsap.defaults({ duration: duration.base, ease: 'wbf.out' })

export { gsap, ScrollTrigger, useGSAP }
