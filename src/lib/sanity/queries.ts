import { defineQuery } from 'next-sanity'

/** Toda imagen se pide con recorte, punto de interés, dimensiones reales y LQIP. */
const imageFields = /* groq */ `
  alt,
  crop,
  hotspot,
  "asset": asset->{
    _id,
    "lqip": metadata.lqip,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height,
    "aspectRatio": metadata.dimensions.aspectRatio
  }
`

const projectSummaryFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  category,
  year,
  location,
  "featured": coalesce(featured, false),
  "cover": cover{${imageFields}}
`

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(orderRank) {
    ${projectSummaryFields}
  }
`)

export const FEATURED_PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current) && featured == true] | order(orderRank) {
    ${projectSummaryFields}
  }
`)

export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0] {
    ${projectSummaryFields},
    description,
    "summary": pt::text(description),
    "gallery": gallery[defined(asset)]{ _key, ${imageFields} }
  }
`)

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{ "slug": slug.current }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_id == "homePage"][0] {
    "image": hero.heroImage{${imageFields}},
    "project": hero.heroProject->{ title, "slug": slug.current, location }
  }
`)

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0] {
    title,
    intro,
    body,
    "image": image{${imageFields}}
  }
`)

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_id == "siteSettings"][0] {
    tagline,
    contactEmail,
    phone,
    phoneLink,
    address,
    instagramUrl,
    linkedinUrl,
    seoTitle,
    seoDescription,
    "ogImage": ogImage{${imageFields}}
  }
`)
