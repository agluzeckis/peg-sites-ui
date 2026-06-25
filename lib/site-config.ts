export type Grad = "mint" | "lime" | "teal"

export type Offering = {
  title: string
  time: string
  grad: Grad
  desc: string
}

export type Value = {
  title: string
  icon: string
  desc: string
}

export type Stat = {
  num: string
  label: string
}

export type SitePromise = {
  title: string
  icon: string
  desc: string
}

export type ContactDetail = {
  label: string
  value: string
  icon: string
}

export type SiteConfig = {
  id: string
  name: string
  gradients: Record<Grad, string>

  offerings: Offering[]
  offeringsSection: { eyebrow: string; heading: string }

  values: Value[]
  valuesSection: { eyebrow: string; heading: string }

  stats: Stat[]
  promises: SitePromise[]

  contactDetails: ContactDetail[]

  meta: {
    home: { title: string; description: string }
    about: { title: string; description: string }
    contact: { title: string; description: string }
  }
}
