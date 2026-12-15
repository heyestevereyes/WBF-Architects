import { CogIcon } from '@sanity/icons/Cog'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Ajustes del sitio',
  type: 'document',
  icon: CogIcon,
  fieldsets: [
    { name: 'contact', title: 'Datos de contacto' },
    { name: 'seo', title: 'Buscadores y redes (SEO)' },
  ],
  fields: [
    defineField({
      name: 'tagline',
      title: 'Lema de portada',
      type: 'string',
      description:
        'Frase que aparece bajo el monograma en la página de inicio, en inglés. Ejemplo: “Watson, Bertram & Fell Architects”.',
      validation: (rule) => rule.required().max(60).warning('Una línea corta se ve mejor.'),
    }),
    defineField({
      name: 'contactEmail',
      title: 'Correo de contacto',
      type: 'string',
      fieldset: 'contact',
      description: 'Se muestra en la página de contacto y en el pie.',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Teléfono',
      type: 'string',
      fieldset: 'contact',
      description: 'Con prefijo internacional, p. ej. +44 1225 000000.',
    }),
    defineField({
      name: 'address',
      title: 'Dirección postal',
      type: 'text',
      rows: 4,
      fieldset: 'contact',
      description: 'Una línea por cada parte de la dirección.',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Redes sociales',
      type: 'array',
      description: 'Se muestran en el pie y en la página de contacto.',
      of: [
        defineArrayMember({
          name: 'socialLink',
          title: 'Red social',
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Red',
              type: 'string',
              description: 'Elige la plataforma.',
              options: { list: ['Instagram', 'LinkedIn', 'Facebook', 'Pinterest', 'Houzz'] },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Enlace al perfil',
              type: 'url',
              description: 'La dirección completa, empezando por https://',
              validation: (rule) => rule.required().uri({ scheme: ['https', 'http'] }),
            }),
          ],
          preview: { select: { title: 'platform', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'seoTitle',
      title: 'Título por defecto',
      type: 'string',
      fieldset: 'seo',
      description: 'Título de la portada en Google y al compartir el sitio.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Descripción por defecto',
      type: 'text',
      rows: 3,
      fieldset: 'seo',
      description: 'Frase breve que aparece bajo el título en Google (máximo 160 caracteres).',
      validation: (rule) => rule.max(160).warning('Google suele cortar a partir de 160.'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Imagen al compartir',
      type: 'imageWithAlt',
      fieldset: 'seo',
      description: 'La que aparece al compartir un enlace. Ideal: horizontal, 1200 × 630 px o más.',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Ajustes del sitio' }),
  },
})
