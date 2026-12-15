import { HomeIcon } from '@sanity/icons/Home'
import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Página de inicio',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'hero',
      title: 'Portada principal',
      type: 'object',
      description: 'Lo primero que se ve al entrar: una foto a pantalla completa y su proyecto.',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'heroImage',
          title: 'Foto de portada',
          type: 'imageWithAlt',
          description:
            'Ocupa toda la pantalla. Usa una foto horizontal de al menos 2400 px de ancho (ideal 3840). Pulsa “Edit” y coloca el círculo sobre lo más importante: en el móvil la foto se recorta mucho por los lados.',
          validation: (rule) => rule.required().assetRequired(),
        }),
        defineField({
          name: 'heroProject',
          title: 'Proyecto de la foto',
          type: 'reference',
          to: [{ type: 'project' }],
          options: { disableNew: true },
          description:
            'De este proyecto salen la ubicación y el nombre que se ven abajo a la izquierda, y el enlace al pulsarlos. Debe estar publicado.',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'intro',
      title: 'Presentación del despacho',
      type: 'object',
      description: 'El bloque de texto grande que aparece justo debajo de la portada.',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'label',
          title: 'Etiqueta',
          type: 'string',
          description: 'El título pequeño de la esquina superior derecha.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'paragraphs',
          title: 'Párrafos',
          type: 'array',
          of: [{ type: 'text', rows: 4 }],
          description:
            'Cada elemento es un párrafo. Escríbelo con mayúsculas y minúsculas normales: el sitio lo muestra en mayúsculas.',
          validation: (rule) => rule.required().min(1),
        }),
      ],
    }),
    defineField({
      name: 'contactImage',
      title: 'Foto de contacto',
      type: 'imageWithAlt',
      description:
        'La foto junto al formulario de contacto. Ideal: casi cuadrada y de al menos 1600 px de ancho.',
      validation: (rule) => rule.required().assetRequired(),
    }),
  ],
  preview: {
    select: { media: 'hero.heroImage' },
    prepare: ({ media }) => ({ title: 'Página de inicio', media }),
  },
})
