import type { Metadata } from "next"

import { getSite } from "@/lib/site"
import { HomeHero } from "@/components/sections/home-hero"
import { Offerings } from "@/components/sections/offerings"
import { ValuesStrip } from "@/components/sections/values-strip"
import { CtaBand } from "@/components/sections/cta-band"

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return { title: site.meta.home.title, description: site.meta.home.description }
}

export default function Page() {
  return (
    <>
      <HomeHero />
      <Offerings />
      <ValuesStrip />
      <CtaBand />
    </>
  )
}

