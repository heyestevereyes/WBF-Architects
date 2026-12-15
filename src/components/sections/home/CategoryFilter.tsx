'use client'

import { useState } from 'react'

import type { Category, CategorySlug } from '@/lib/data/types'

export function CategoryFilter({ categories }: { categories: Category[] }) {
  // El filtrado aún no está conectado: falta cambiar este estado al pulsar y filtrar la rejilla.
  const [activeCategory] = useState<CategorySlug | null>(null)

  return (
    <ul aria-label="Project categories" className="flex flex-wrap gap-[13px]">
      {categories.map(({ slug, label }) => (
        <li key={slug}>
          <button
            type="button"
            aria-pressed={activeCategory === slug}
            // El ::after amplía el área táctil a 44px sin cambiar el tamaño que se ve.
            className="relative cursor-pointer bg-rust p-[0.42em] font-sans text-section-sub font-medium text-butter after:absolute after:inset-x-0 after:-inset-y-[6.5px] hover:opacity-85 focus-visible:outline-butter"
          >
            {label}
          </button>
        </li>
      ))}
    </ul>
  )
}
