import type { Metadata } from "next"

import { posts } from "@/lib/posts"
import { PageHero } from "@/components/page-hero"
import { FeaturedPostCard, PostCard } from "@/components/post-card"

export const metadata: Metadata = {
  title: "Blog",
  description: "Calm, practical advice for busy families.",
}

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <>
      <PageHero eyebrow="The blog" title="Calm, practical advice for busy families." titleWidth="max-w-[760px]" />

      <section className="bg-white pt-12 md:pt-16 pb-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <FeaturedPostCard post={featured} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

