import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from 'sanity/presentation'

/** Relaciona cada documento con las páginas donde aparece, para la vista previa. */
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    { route: '/', filter: '_id == "homePage"' },
    { route: '/projects/:slug', filter: '_type == "project" && slug.current == $slug' },
    { route: '/about', filter: '_id == "aboutPage"' },
    { route: '/contact', filter: '_id == "siteSettings"' },
  ]),
  locations: {
    homePage: defineLocations({
      locations: [{ title: 'Inicio', href: '/' }],
    }),
    project: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || 'Proyecto', href: `/projects/${doc.slug}` }] : []),
          { title: 'Listado de proyectos', href: '/projects' },
          { title: 'Inicio', href: '/' },
        ],
      }),
    }),
    aboutPage: defineLocations({
      locations: [{ title: 'Despacho', href: '/about' }],
    }),
    siteSettings: defineLocations({
      message: 'Estos datos se usan en todo el sitio.',
      locations: [
        { title: 'Contacto', href: '/contact' },
        { title: 'Inicio', href: '/' },
      ],
    }),
  },
}
