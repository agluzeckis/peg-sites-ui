import Link from "next/link"

import type { Post } from "@/lib/posts"
import { getSite } from "@/lib/site"

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
  </svg>
)

export async function FeaturedPostCard({ post }: { post: Post }) {
  const { gradients } = await getSite()
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-lift grid grid-cols-1 md:grid-cols-[1.1fr_.9fr] gap-9 items-center bg-white border border-hairline rounded-card overflow-hidden shadow-[0_1px_2px_rgba(66,77,93,.08)] mb-12 block"
    >
      <div className={`h-[220px] md:h-[320px] ${gradients[post.grad]}`} />
      <div className="px-6 md:px-0 md:pr-9 py-7">
        <span className="inline-flex px-3 py-1 rounded-full bg-coolgrey text-charcoal text-xs font-bold">
          {post.category}
        </span>
        <h2 className="font-bold text-teal text-[1.6rem] md:text-[2rem] leading-tight my-3.5">{post.title}</h2>
        <p className="text-fg2 text-[1.125rem] font-medium leading-relaxed">{post.excerpt}</p>
        <div className="flex items-center gap-1.5 mt-[18px] text-teal font-bold text-[15px]">
          Read article <ChevronRight />
        </div>
      </div>
    </Link>
  )
}

export async function PostCard({ post }: { post: Post }) {
  const { gradients } = await getSite()
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-lift bg-white border border-hairline rounded-card overflow-hidden shadow-[0_1px_2px_rgba(66,77,93,.08)] flex flex-col block"
    >
      <div className={`h-[168px] ${gradients[post.grad]}`} />
      <div className="px-[22px] pt-5 pb-6 flex flex-col flex-1">
        <span className="self-start px-[11px] py-1 rounded-full bg-coolgrey text-charcoal text-[11.5px] font-bold">
          {post.category}
        </span>
        <h3 className="font-bold text-teal text-[1.2rem] leading-snug my-3">{post.title}</h3>
        <p className="text-sm text-fg2 leading-relaxed flex-1 font-medium">{post.excerpt}</p>
        <p className="text-sm mt-4 text-teal font-bold">{post.date} · {post.readTime}</p>
      </div>
    </Link>
  )
}
