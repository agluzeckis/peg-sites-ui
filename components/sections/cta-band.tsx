import Link from "next/link"

export function CtaBand() {
  return (
    <section className="bg-lime py-12 md:py-[60px]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex items-center justify-between gap-8 flex-wrap">
        <div>
          <h2 className="font-bold text-teal text-[2.5rem] leading-tight">A calmer morning. A happier home.</h2>
          <p className="text-teal/85 mt-2 text-[1.125rem] font-medium">
            See if your school offers Premier wraparound care.
          </p>
        </div>
        <Link href="/contact" className="btn-secondary">
          Find your school
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
