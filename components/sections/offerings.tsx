import { getSite } from "@/lib/site"

export async function Offerings() {
  const site = await getSite()
  const { offerings, gradients, offeringsSection: s } = site
  return (
    <section className="bg-white py-16 md:py-[86px]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <p className="eyebrow text-mint mb-3">{s.eyebrow}</p>
        <h2 className="font-bold text-teal text-[2rem] md:text-[2.5rem] leading-tight max-w-[600px]">
          {s.heading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-11">
          {offerings.map((o) => (
            <div key={o.title} className="card-lift bg-white border border-hairline rounded-card overflow-hidden shadow-[0_1px_2px_rgba(66,77,93,.08)]">
              <div className={`h-[168px] ${gradients[o.grad]} flex items-end p-4`}>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 text-teal text-xs font-bold">
                  {o.time}
                </span>
              </div>
              <div className="px-6 pt-5 pb-6">
                <h3 className="font-bold text-teal text-[1.35rem] leading-snug mb-2">{o.title}</h3>
                <p className="text-sm text-fg2 leading-relaxed font-medium">{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
