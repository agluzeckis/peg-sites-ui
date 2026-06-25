import type { Metadata } from "next"

import { getSite } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { Icon } from "@/components/icon"

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return { title: site.meta.about.title, description: site.meta.about.description }
}

export default async function AboutPage() {
  const { stats, promises, gradients } = await getSite()
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We're not another provider. We're a partner."
        subtitle="For over two decades we've helped schools and families give children the best start — active, happy and looked after, every single day."
      />

      {/* Story */}
      <section className="bg-white py-16 md:py-[76px]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className={`h-[280px] md:h-[380px] rounded-card ${gradients.teal} flex items-center justify-center text-white/90`}>
            <span className="text-xs font-bold tracking-wide">[ Our coaches with children ]</span>
          </div>
          <div>
            <h2 className="font-bold text-teal text-[2rem] md:text-[2.5rem] leading-tight">Happy kids. Healthy futures.</h2>
            <p className="mt-4 text-[1.125rem] font-medium leading-relaxed">
              That's the promise behind everything we do. Wraparound care should never feel like a compromise — it should feel like the safest, happiest part of your child's day.
            </p>
            <p className="mt-3.5 text-[1.125rem] font-medium leading-relaxed">
              Every coach is consent-cleared and safeguarding-trained. Every session is planned to balance energy and calm, so children arrive home settled, fed and ready to wind down.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-coolgrey py-12 md:py-16">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-light text-[3.4rem] leading-none text-teal tracking-tight">{s.num}</div>
              <div className="text-sm mt-2.5 font-bold text-charcoal">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Promises */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8">
          <h2 className="font-bold text-teal text-[2rem] md:text-[2.5rem] leading-tight max-w-[560px]">Our promise to every family.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {promises.map((p) => (
              <div key={p.title} className="bg-coolgrey rounded-card px-[26px] py-7">
                <div className="w-[50px] h-[50px] rounded-[14px] bg-mint flex items-center justify-center text-teal mb-4">
                  <Icon name={p.icon} />
                </div>
                <h3 className="font-bold text-teal text-[1.3rem] leading-snug">{p.title}</h3>
                <p className="text-sm text-fg2 leading-relaxed mt-2 font-medium">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

