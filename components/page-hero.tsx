type PageHeroProps = {
  eyebrow: string
  title: string
  subtitle?: string
  titleWidth?: string
}

export function PageHero({ eyebrow, title, subtitle, titleWidth = "max-w-[820px]" }: PageHeroProps) {
  return (
    <section className="bg-coolgrey pt-14 md:pt-[72px] pb-12 md:pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <p className="eyebrow text-teal mb-3.5">{eyebrow}</p>
        <h1 className={`font-light text-teal leading-[1.1] tracking-[0.02em] text-[2.5rem] md:text-[3.5rem] ${titleWidth}`}>
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-[640px] mt-[18px] text-[1.2rem] font-medium leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
