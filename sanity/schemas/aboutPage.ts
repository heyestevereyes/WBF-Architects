import { UsersIcon } from '@sanity/icons/Users'
import { defineField, defineType } from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Página del despacho',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      description: 'Encabezado de la página About.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introducción',
      type: 'text',
      rows: 4,
      description: 'Uno o dos párrafos cortos que presentan al despacho (en inglés).',
    }),
    defineField({
      name: 'image',
      title: 'Imagen principal',
      type: 'imageWithAlt',
      description: 'Foto del equipo, del estudio o de una obra representativa.',
    }),
    defineField({
      name: 'body',
      title: 'Contenido',
      type: 'richText',
      description: 'Historia, enfoque y servicios del despacho (en inglés).',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Página del despacho' }),
  },
})
