// Shim — metadata now lives in lib/sites/. Import from @/lib/site going forward.
import { site } from "./site"

export const homePage = { meta: site.meta.home }
export const aboutPage = { meta: site.meta.about }
export const contactPage = { meta: site.meta.contact }

