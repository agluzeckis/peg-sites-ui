import { NextRequest, NextResponse } from "next/server"

// Map subdomains to site IDs registered in lib/site.ts
const SUBDOMAIN_MAP: Record<string, string> = {
  careers: "careers",
  franchise: "franchise",
  www: "premier-education",
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? ""
  // Strip port (e.g. localhost:3000 → localhost)
  const subdomain = host.split(".")[0].split(":")[0]
  const siteId =
    SUBDOMAIN_MAP[subdomain] ??
    process.env.NEXT_PUBLIC_SITE_ID ??
    "premier-education"

  // Forward the resolved site ID to server components via a request header
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-site-id", siteId)

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  // Run on all routes except Next.js internals and static files
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
