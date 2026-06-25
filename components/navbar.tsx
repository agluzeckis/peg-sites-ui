"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-hairline">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex items-center gap-7 h-[68px] md:h-[76px]">
        <Link href="/" className="text-teal font-black text-[1.1rem] md:text-[1.2rem] tracking-tight shrink-0">
          Premier Education
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-7 ml-2">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "font-bold text-[15.5px] pb-1 border-b-2 border-transparent text-charcoal hover:text-teal transition-colors",
                isActive(href) && "text-teal border-lime"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <Link href="/contact" className="hidden sm:flex text-teal">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </Link>
          <Link href="/contact" className="hidden sm:inline-flex btn-primary !min-h-[46px] !px-[1.4rem]">
            Book a club
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </Link>
          <button
            className="md:hidden text-teal p-1"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="7" x2="20" y2="7"/>
              <line x1="4" y1="12" x2="20" y2="12"/>
              <line x1="4" y1="17" x2="20" y2="17"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-hairline bg-white px-5 py-3">
          <nav className="flex flex-col">
            {links.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "py-3 font-bold border-hairline cursor-pointer",
                  i < links.length - 1 && "border-b",
                  isActive(href) ? "text-teal" : "text-charcoal"
                )}
              >
                {label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="btn-primary w-full mt-4">
              Book a club
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}


