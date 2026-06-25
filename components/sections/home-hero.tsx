import Link from "next/link"

const Star = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

export function HomeHero() {
  return (
    <section className="bg-coolgrey relative overflow-hidden">
      <div aria-hidden="true" className="absolute -left-1/5 -right-1/5 -bottom-[70px] h-[240px] rounded-full bg-mint opacity-30 [transform:scaleX(1.4)]" />
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-12 md:pt-[76px] pb-16 md:pb-[92px] relative grid grid-cols-1 md:grid-cols-[1.05fr_.95fr] gap-10 md:gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-mint text-teal text-[12.5px] font-bold">
            Wraparound care · breakfast &amp; after-school
          </span>
          <h1 className="font-light text-teal leading-[1.1] tracking-[0.02em] text-[2.75rem] md:text-[4.25rem] mt-[18px]">
            Childcare that<br />feels like<br />peace of mind.
          </h1>
          <p className="max-w-[470px] mt-5 text-[1.2rem] font-medium leading-relaxed">
            Reliable breakfast and after-school care that fits around your day. Happy, looked-after children — and one less thing to worry about.
          </p>
          <div className="flex gap-3.5 mt-[30px] flex-wrap">
            <Link href="/contact" className="btn-primary">
              Find your school
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
            <Link href="/about" className="btn-secondary">How it works</Link>
          </div>
          <div className="flex items-center gap-2 mt-7">
            <span className="flex gap-0.5 text-lime">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}
            </span>
            <span className="text-sm font-bold text-charcoal">25,000+ 5-star reviews from families</span>
          </div>
        </div>
        <div className="relative">
            <div className="h-[300px] md:h-[430px] rounded-card bg-gradient-to-br from-mint to-teal flex items-center justify-center shadow-md">
            <div className="flex flex-col items-center gap-2.5 text-white/90">
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" x2="9.01" y1="9" y2="9" /><line x1="15" x2="15.01" y1="9" y2="9" />
              </svg>
              <span className="text-xs font-bold tracking-wide">[ Children at after-school club ]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
