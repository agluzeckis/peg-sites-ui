# peg-sites-ui

A multi-tenant Next.js 16 application that serves multiple branded sites (Premier Education, Careers, Franchise) from a single codebase. The active site is resolved per-request via subdomain detection in middleware.

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **shadcn/ui** component library
- **TypeScript**

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format all TypeScript files with Prettier |
| `npm run typecheck` | Run TypeScript type checking |

## Multi-site setup

The app serves three sites from the same codebase, selected by subdomain:

| Subdomain | Site ID | Config file |
|---|---|---|
| `www` | `premier-education` | `lib/sites/premier-education.ts` |
| `careers` | `careers` | `lib/sites/careers.ts` |
| `franchise` | `franchise` | `lib/sites/franchise.ts` |

The middleware (`middleware.ts`) reads the incoming `host` header, maps the subdomain to a site ID, and injects an `x-site-id` request header. Server components call `getSite()` from `lib/site.ts` to retrieve the correct `SiteConfig`.

To force a specific site during local development, set the environment variable:

```bash
NEXT_PUBLIC_SITE_ID=careers npm run dev
```

## Adding shadcn/ui components

```bash
npx shadcn@latest add <component>
```

Components are placed in `components/ui/` and can be imported as:

```tsx
import { Button } from "@/components/ui/button"
```

## Project structure

```
app/                  # Next.js App Router pages
components/           # Shared UI components
  sections/           # Page-level section components
  ui/                 # shadcn/ui primitives
lib/
  site-config.ts      # SiteConfig type definitions
  site.ts             # Per-request site resolution (getSite)
  sites/              # Per-site data configs
middleware.ts         # Subdomain → site ID mapping
```
