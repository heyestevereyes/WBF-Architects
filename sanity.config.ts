'use client'

import { esESLocale } from '@sanity/locale-es-es'
import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'

import { resolve } from './sanity/presentation'
import { schemaTypes, singletonTypes } from './sanity/schemas'
import { structure } from './sanity/structure'
import { dataset, projectId, studioUrl } from './src/lib/sanity/env'

const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'default',
  title: 'Watson, Bertram & Fell',
  basePath: studioUrl,
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
    newDocumentOptions: (options) =>
      options.filter(({ templateId }) => !singletonTypes.has(templateId)),
  },
  plugins: [
    structureTool({ title: 'Contenido', structure }),
    presentationTool({
      title: 'Vista previa',
      resolve,
      previewUrl: {
        previewMode: {
          enable: '/api/draft-mode/enable',
          disable: '/api/draft-mode/disable',
        },
      },
    }),
    esESLocale(),
  ],
  // Panel siempre en español, sea cual sea el idioma del navegador.
  i18n: {
    locales: (locales) => locales.filter(({ id }) => id === 'es-ES'),
  },
  // Funciones avanzadas desactivadas para mantener el panel simple.
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  tasks: { enabled: false },
})
