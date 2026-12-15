/**
 * En la vista previa de Sanity los textos llevan marcas invisibles (stega). `cleanText` las quita
 * antes de usarlos en enlaces o metadata; con datos locales no cambia nada.
 */
export { stegaClean as cleanText } from '@sanity/client/stega'
