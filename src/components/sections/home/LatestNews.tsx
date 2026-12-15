import { PostCard } from '@/components/ui/PostCard'
import { getLatestPosts } from '@/lib/data'

import { NewsCarousel } from './NewsCarousel'

export async function LatestNews() {
  const posts = await getLatestPosts(8)

  return (
    <section
      aria-labelledby="news-heading"
      className="bg-paper pt-news-top pb-news-bottom text-forest"
    >
      <NewsCarousel
        heading={
          // Mismo ajuste óptico que el título "Projects".
          <h2
            id="news-heading"
            className="relative top-[0.15em] -mb-[0.16em] text-section-title uppercase"
          >
            Latest News
          </h2>
        }
      >
        {posts.map((post) => (
          <li key={post.slug} className="flex-none pl-news-gap">
            <div className="w-news-card">
              <PostCard post={post} />
            </div>
          </li>
        ))}
      </NewsCarousel>
    </section>
  )
}
