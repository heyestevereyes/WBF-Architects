import { aboutPage } from './aboutPage'
import { homePage } from './homePage'
import { imageWithAlt } from './imageWithAlt'
import { project } from './project'
import { richText } from './richText'
import { siteSettings } from './siteSettings'

export const schemaTypes = [homePage, project, aboutPage, siteSettings, imageWithAlt, richText]

/** Documentos únicos: no se pueden duplicar, crear otra vez ni borrar. */
export const singletonTypes = new Set(['homePage', 'aboutPage', 'siteSettings'])
