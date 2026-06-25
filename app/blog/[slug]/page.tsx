import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import type { PageProps } from "next/types"

import { getPost, posts } from "@/lib/posts"
import { getSite } from "@/lib/site"

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const { gradients } = await getSite()

  return (
    <article className="bg-white">
      <div className="max-w-[760px] mx-auto px-5 md:px-8 pt-12 md:pt-14">
        <Link href="/blog" className="inline-flex items-center gap-1.5 font-bold text-teal text-[15.5px] hover:opacity-75 transition-opacity">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
          </svg>
          Back to blog
        </Link>
        <div className="mt-6">
          <span className="inline-flex px-3 py-1.5 rounded-full bg-mint text-teal text-xs font-bold">{post.category}</span>
          <h1 className="font-light text-teal leading-[1.15] tracking-[0.02em] text-[2.1rem] md:text-[2.9rem] mt-4">{post.title}</h1>
          <p className="mt-[18px] text-sm text-fg2 font-bold">By {post.author} · {post.date} · {post.readTime}</p>
        </div>
      </div>

      <div className="max-w-[980px] mx-auto mt-8 px-5 md:px-8">
        <div className={`h-[240px] md:h-[380px] rounded-card ${gradients[post.grad]}`} />
      </div>

      <div className="max-w-[760px] mx-auto px-5 md:px-8 pt-10 pb-6">
        {post.body.map((paragraph, i) => (
          <p key={i} className="mb-[22px] text-[1.18rem] font-medium leading-[1.65]">{paragraph}</p>
        ))}
        <blockquote className="my-9 pl-7 border-l-4 border-lime">
          <p className="text-[1.6rem] font-bold leading-snug text-teal m-0">{post.quote}</p>
        </blockquote>
        {post.bodyEnd.map((paragraph, i) => (
          <p key={i} className="mb-[22px] text-[1.18rem] font-medium leading-[1.65]">{paragraph}</p>
        ))}
      </div>

      <section className="bg-coolgrey py-12 md:py-14 mt-6">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex items-center justify-between gap-6 flex-wrap">
          <h3 className="font-bold text-teal text-[1.875rem] leading-snug">Keep reading on the blog.</h3>
          <Link href="/blog" className="btn-secondary">All articles</Link>
        </div>
      </section>
    </article>
  )
}

