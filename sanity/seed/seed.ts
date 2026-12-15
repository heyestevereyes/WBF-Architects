/**
 * Sube a Sanity el contenido local de content/ (se usará al conectar el CMS).
 *
 * pnpm seed            crea lo que falte (no pisa cambios hechos en el Studio)
 * pnpm seed --replace  sobrescribe esos documentos
 */
import { createReadStream } from 'node:fs'
import path from 'node:path'

import { getCliClient } from 'sanity/cli'

import { aboutPage } from '../../content/aboutPage'
import { homePage } from '../../content/homePage'
import { projects } from '../../content/projects'
import { siteSettings } from '../../content/siteSettings'
import type { ImageAsset } from '../../src/lib/data/types'

const client = getCliClient({ apiVersion: '2026-12-01' })
const replace = process.argv.includes('--replace')
const uploaded = new Map<string, string>()
const documentId = (slug: string) => `seed-project-${slug}`

async function image({ src, alt, focalPoint }: ImageAsset) {
  let assetId = uploaded.get(src)
  if (!assetId) {
    const file = path.resolve(process.cwd(), 'public', `.${src}`)
    const asset = await client.assets.upload('image', createReadStream(file), {
      filename: src.split('/').slice(-2).join('-'),
    })
    assetId = asset._id
    uploaded.set(src, assetId)
  }
  return {
    _type: 'imageWithAlt',
    alt,
    asset: { _type: 'reference', _ref: assetId },
    hotspot: { _type: 'sanity.imageHotspot', ...focalPoint, width: 0.3, height: 0.3 },
  }
}

async function save(document: { _id: string; _type: string } & Record<string, unknown>) {
  if (replace) await client.createOrReplace(document)
  else await client.createIfNotExists(document)
  console.log(`✓ ${document._id}`)
}

async function seed() {
  const { projectId, dataset } = client.config()
  if (!projectId || projectId === 'missing-project-id') {
    throw new Error('Define NEXT_PUBLIC_SANITY_PROJECT_ID en .env.local')
  }
  console.log(`Sembrando ${projectId}/${dataset}…`)

  for (const project of projects) {
    const _id = documentId(project.slug)
    // Evita volver a subir fotos de un proyecto que ya existe.
    if (!replace && (await client.getDocument(_id))) {
      console.log(`– ${_id} ya existe`)
      continue
    }

    const { cover, slug, gallery: photos, thumbnail, hoverImages, ...fields } = project
    const list = async (items: ImageAsset[]) => {
      const result = []
      for (const [index, item] of items.entries()) {
        result.push({ _key: `image-${index}`, ...(await image(item)) })
      }
      return result
    }

    await save({
      ...fields,
      _id,
      _type: 'project',
      slug: { _type: 'slug', current: slug },
      cover: await image(cover),
      gallery: await list(photos),
      thumbnail: thumbnail && (await image(thumbnail)),
      hoverImages: hoverImages && (await list(hoverImages)),
    })
  }

  await save({
    _id: 'aboutPage',
    _type: 'aboutPage',
    ...aboutPage,
    image: aboutPage.image && (await image(aboutPage.image)),
  })

  await save({
    _id: 'homePage',
    _type: 'homePage',
    hero: {
      heroImage: await image(homePage.hero.heroImage),
      heroProject: { _type: 'reference', _ref: documentId(homePage.hero.heroProject.slug) },
    },
    intro: homePage.intro,
  })

  await save({
    _id: 'siteSettings',
    _type: 'siteSettings',
    ...siteSettings,
    socialLinks: siteSettings.socialLinks?.map((link, index) => ({
      _key: `social-${index}`,
      _type: 'socialLink',
      ...link,
    })),
    ogImage: siteSettings.ogImage && (await image(siteSettings.ogImage)),
  })
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
