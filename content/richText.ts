import type { RichText } from '../src/lib/data/types'

/** Párrafos sencillos en formato Portable Text, el mismo que guarda Sanity. */
export function paragraphs(key: string, ...texts: string[]): RichText {
  return texts.map((text, index) => ({
    _key: `${key}-${index}`,
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: [{ _key: `${key}-${index}-span`, _type: 'span', marks: [], text }],
  }))
}
