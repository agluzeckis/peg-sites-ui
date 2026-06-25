import { getSite } from "@/lib/site"
import { Icon } from "@/components/icon"

export async function ValuesStrip() {
  const { values, valuesSection: s } = await getSite()
  return (
    <section className="bg-teal py-16 md:py-[76px]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <p className="eyebrow text-lime mb-3">{s.eyebrow}</p>
        <h2 className="font-bold text-white text-[2rem] md:text-[2.5rem] leading-tight max-w-[600px] mb-10 md:mb-12">
          {s.heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-11">
          {values.map((v) => (
            <div key={v.title}>
              <div className="w-[54px] h-[54px] rounded-[14px] bg-white/10 flex items-center justify-center mb-[18px] text-lime">
                <Icon name={v.icon} />
              </div>
              <h3 className="font-bold text-white text-2xl leading-snug">{v.title}</h3>
              <p className="text-white/80 mt-2 text-[1.125rem] font-medium leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
