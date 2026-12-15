import { ProjectsIcon } from '@sanity/icons/Projects'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineArrayMember, defineField, defineType } from 'sanity'

const categories = [
  { title: 'Conversión', value: 'conversion' },
  { title: 'Obra nueva', value: 'new-houses' },
  { title: 'Restauración y ampliación', value: 'restorations-extensions' },
  { title: 'Hoteles', value: 'hotels' },
]

export const project = defineType({
  name: 'project',
  title: 'Proyecto',
  type: 'document',
  icon: ProjectsIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'project' }),
    defineField({
      name: 'title',
      title: 'Nombre del proyecto',
      type: 'string',
      description: 'Se muestra en el listado y en la página del proyecto.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección en la web',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      description:
        'Pulsa “Generate” para crearla a partir del nombre. Si la cambias después, los enlaces antiguos dejarán de funcionar.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: { list: categories },
      description: 'Tipo de trabajo. En la web se muestra en inglés.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Año',
      type: 'number',
      description: 'Año de finalización de la obra, con cuatro cifras.',
      validation: (rule) => rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
      description: 'Pueblo o zona, p. ej. “Bath, Somerset”. Evita direcciones exactas de clientes.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Imagen de portada',
      type: 'imageWithAlt',
      description:
        'La imagen principal. Sube fotos de al menos 2400 px de ancho. Con “Edit” puedes marcar el punto de interés para que no se corte.',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'gallery',
      title: 'Galería',
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
      options: { layout: 'grid' },
      description:
        'Fotos adicionales (la portada ya se muestra aparte). Arrástralas para cambiar el orden. Cada una necesita su texto alternativo.',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Miniatura',
      type: 'imageWithAlt',
      description:
        'La foto de la tarjeta del proyecto. Horizontal; se recorta a una proporción de 789 × 483.',
      validation: (rule) => rule.required().assetRequired(),
    }),
    defineField({
      name: 'hoverImages',
      title: 'Fotos al pasar el cursor',
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
      options: { layout: 'grid' },
      description: 'Exactamente tres fotos, en el orden en que deben aparecer.',
      validation: (rule) => rule.required().length(3),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'richText',
      description: 'Texto del proyecto, en inglés.',
    }),
    defineField({
      name: 'featured',
      title: 'Destacado en la portada',
      type: 'boolean',
      initialValue: false,
      description: 'Actívalo para que aparezca en la página de inicio.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      year: 'year',
      location: 'location',
      featured: 'featured',
      media: 'cover',
    },
    prepare: ({ title, category, year, location, featured, media }) => {
      const categoryTitle = categories.find((item) => item.value === category)?.title
      return {
        title: `${featured ? '★ ' : ''}${title || 'Sin nombre'}`,
        subtitle: [categoryTitle, year, location].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
