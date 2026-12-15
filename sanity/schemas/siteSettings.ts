import { CogIcon } from '@sanity/icons/Cog'
import { defineField, defineType } from 'sanity'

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
      description: 'Se muestra en el pie y en la sección de contacto.',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'careersUrl',
      title: 'Enlace de empleo',
      type: 'url',
      fieldset: 'contact',
      initialValue: '/careers',
      description:
        'Adónde lleva “careers page” en la sección de contacto: /careers o una dirección completa (https://…).',
      validation: (rule) => rule.required().uri({ allowRelative: true, scheme: ['https', 'http'] }),
    }),
    defineField({
      name: 'phone',
      title: 'Teléfono',
      type: 'string',
      fieldset: 'contact',
      description: 'Tal como se verá, p. ej. 01 225 33 72 73.',
    }),
    defineField({
      name: 'phoneLink',
      title: 'Teléfono para el enlace',
      type: 'string',
      fieldset: 'contact',
      description:
        'El mismo número sin espacios y con prefijo internacional, p. ej. +441225337273. Es el que marca el móvil al pulsarlo.',
      validation: (rule) =>
        rule
          .regex(/^\+\d{8,15}$/, { name: 'teléfono internacional' })
          .error('Usa el formato +441225337273.'),
    }),
    defineField({
      name: 'address',
      title: 'Dirección postal',
      type: 'string',
      fieldset: 'contact',
      description: 'En una sola línea, p. ej. 6 Old King Street, Bath, BA1 2JW.',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram',
      type: 'url',
      fieldset: 'contact',
      description: 'Enlace al perfil, empezando por https://. Si lo dejas vacío, no se muestra.',
      validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn',
      type: 'url',
      fieldset: 'contact',
      description: 'Enlace al perfil, empezando por https://. Si lo dejas vacío, no se muestra.',
      validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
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
