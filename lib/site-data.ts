// Shim — data now lives in lib/sites/. Import from @/lib/site going forward.
import { site } from "./site"

export const { gradients, offerings, values, stats, promises, contactDetails } = site
export type { Grad, Offering, Value, Stat, SitePromise, ContactDetail } from "./site-config"

