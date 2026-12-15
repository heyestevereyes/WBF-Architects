import { defineField, defineType } from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Imagen',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Texto alternativo',
      type: 'string',
      description:
        'Describe en inglés lo que se ve (p. ej. “Stone garden room with tall sash windows”). Lo usan los lectores de pantalla y los buscadores.',
      validation: (rule) => rule.required().error('El texto alternativo es obligatorio.'),
    }),
  ],
  preview: {
    select: { title: 'alt', media: 'asset' },
    prepare: ({ title, media }) => ({ title: title || '⚠️ Falta el texto alternativo', media }),
  },
})
