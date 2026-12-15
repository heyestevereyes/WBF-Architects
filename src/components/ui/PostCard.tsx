import type { Post } from '@/lib/data/types'

import { ContentImage } from './ContentImage'

const CARD_RATIO = 501 / 588

/**
 * La tarjeta es vertical y muchas portadas son apaisadas: con object-cover se pintan más anchas
 * que la tarjeta, y `sizes` tiene que reflejarlo para que no salgan borrosas.
 */
function cardSizes(imageRatio: number) {
  const scale = Math.max(1, imageRatio / CARD_RATIO)
  const size = (value: number) => Math.ceil(value * scale)
  return `(min-width: 1226px) ${size(27)}vw, (min-width: 411px) ${size(320)}px, ${size(78)}vw`
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex flex-col gap-0.5">
      <div className="relative aspect-501/588 bg-line/10">
        <ContentImage
          image={post.cover}
          fill
          sizes={cardSizes(post.cover.width / post.cover.height)}
        />
      </div>
      <div className="flex flex-col gap-4 px-2.5 pt-4">
        <ul aria-label="Topics" className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="bg-butter p-[0.55em] text-news-tag font-medium text-pine">
              {tag}
            </li>
          ))}
        </ul>
        {/* Sin el balance de los títulos: Figma parte las líneas de forma normal. */}
        <h3 className="font-sans text-news-title font-medium text-wrap">{post.title}</h3>
      </div>
    </article>
  )
}
