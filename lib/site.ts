import { cache } from "react"
import { headers } from "next/headers"
import type { SiteConfig } from "./site-config"
import { premierEducation } from "./sites/premier-education"
import { careers } from "./sites/careers"
import { franchise } from "./sites/franchise"

const sites: Record<string, SiteConfig> = {
  "premier-education": premierEducation,
  careers,
  franchise,
}

/**
 * Per-request site resolution. Reads the `x-site-id` header injected by
 * middleware (subdomain detection), falling back to NEXT_PUBLIC_SITE_ID or
 * "premier-education". Memoised per request via React.cache().
 */
export const getSite = cache(async (): Promise<SiteConfig> => {
  const h = await headers()
  const siteId =
    h.get("x-site-id") ??
    process.env.NEXT_PUBLIC_SITE_ID ??
    "premier-education"
  return sites[siteId] ?? premierEducation
})

// Build-time fallback — used by lib/site-data.ts and lib/pages.ts shims.
export const site: SiteConfig =
  sites[process.env.NEXT_PUBLIC_SITE_ID ?? "premier-education"] ?? premierEducation
