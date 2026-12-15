import { CogIcon } from '@sanity/icons/Cog'
import { HomeIcon } from '@sanity/icons/Home'
import { ProjectsIcon } from '@sanity/icons/Projects'
import { UsersIcon } from '@sanity/icons/Users'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'
import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Contenido')
    .items([
      S.listItem()
        .id('homePage')
        .title('Página de inicio')
        .icon(HomeIcon)
        .child(
          S.document().schemaType('homePage').documentId('homePage').title('Página de inicio'),
        ),
      // Lista ordenable: el orden que se arrastra aquí es el orden en la web.
      orderableDocumentListDeskItem({
        type: 'project',
        title: 'Proyectos',
        icon: ProjectsIcon,
        S,
        context,
      }),
      S.listItem()
        .id('aboutPage')
        .title('Página del despacho')
        .icon(UsersIcon)
        .child(
          S.document().schemaType('aboutPage').documentId('aboutPage').title('Página del despacho'),
        ),
      S.listItem()
        .id('siteSettings')
        .title('Ajustes del sitio')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Ajustes del sitio'),
        ),
    ])
