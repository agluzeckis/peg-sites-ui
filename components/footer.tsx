import Link from "next/link"

const explore = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

const care = ["Breakfast club", "After-school club", "Holiday wraparound", "Safeguarding"]
const company = ["Careers", "Reviews", "For schools", "Become a partner"]

export function Footer() {
  return (
    <footer className="bg-teal text-white pt-14 pb-8">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 md:gap-10 pb-10">
          <div>
            <p className="font-black text-[1.2rem] tracking-tight">Premier Education</p>
            <p className="text-[15px] leading-relaxed text-white/80 mt-[18px] max-w-[270px]">
              Happy Kids. Healthy Futures. We help schools and families give children the best childhood — active, happy and included.
            </p>
          </div>
          <div>
            <p className="font-bold text-[15px] mb-3.5">Explore</p>
            <ul className="space-y-2.5 text-[14.5px] text-white/80">
              {explore.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-[15px] mb-3.5">Our care</p>
            <ul className="space-y-2.5 text-[14.5px] text-white/80">
              {care.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-bold text-[15px] mb-3.5">Company</p>
            <ul className="space-y-2.5 text-[14.5px] text-white/80">
              {company.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-5 flex justify-between flex-wrap gap-3 text-[13px] text-white/65">
          <span>© 2026 Premier Education. All rights reserved.</span>
          <span className="flex gap-[22px]">
            <a className="cursor-pointer hover:text-white/90">Privacy</a>
            <a className="cursor-pointer hover:text-white/90">Terms</a>
            <a className="cursor-pointer hover:text-white/90">Safeguarding</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
