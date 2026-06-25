import type { SiteConfig } from "../site-config"

export const franchise: SiteConfig = {
  id: "franchise",
  name: "Premier Franchise",

  gradients: {
    mint: "bg-gradient-to-br from-mint to-teal",
    lime: "bg-gradient-to-br from-[#CFE06A] to-[#9DB534]",
    teal: "bg-gradient-to-br from-[#00787F] to-[#004247]",
  },

  offerings: [
    {
      title: "Area Franchise",
      time: "From £25k",
      grad: "lime",
      desc: "Run breakfast and after-school clubs across 5–15 schools in a protected territory. The ideal first step into franchising.",
    },
    {
      title: "Regional Franchise",
      time: "From £75k",
      grad: "mint",
      desc: "Operate at scale across 20–50 schools with a small team of coaches. Strong recurring revenue and brand recognition.",
    },
    {
      title: "Master Franchise",
      time: "From £150k",
      grad: "teal",
      desc: "License the Premier Education model across an entire region or country. The highest-growth, highest-support tier.",
    },
  ],
  offeringsSection: {
    eyebrow: "Investment packages",
    heading: "Find the model that fits your ambition.",
  },

  values: [
    {
      title: "Proven model",
      icon: "check",
      desc: "25 years of operational refinement. A system that works — documented, tested, and ready to deploy.",
    },
    {
      title: "Full support",
      icon: "shield",
      desc: "From launch training to ongoing coaching, you're never on your own. Our team is invested in your success.",
    },
    {
      title: "Recurring revenue",
      icon: "smile",
      desc: "Termly contracts with schools mean predictable income you can plan and grow around.",
    },
  ],
  valuesSection: {
    eyebrow: "Why franchise with us",
    heading: "A proven model, ready to grow.",
  },

  stats: [
    { num: "25+", label: "Years of operation" },
    { num: "120+", label: "Active franchise holders" },
    { num: "£68k", label: "Avg annual franchisee revenue" },
    { num: "94%", label: "Franchise renewal rate" },
  ],

  promises: [
    {
      title: "Territory protection",
      icon: "shield",
      desc: "Your area is yours. No internal competition — guaranteed exclusivity from day one.",
    },
    {
      title: "Training included",
      icon: "check",
      desc: "A structured onboarding programme and ongoing field support from our franchise team.",
    },
    {
      title: "Established brand",
      icon: "heart",
      desc: "Step into a name schools already trust. No cold-start credibility problem.",
    },
  ],

  contactDetails: [
    { label: "Franchise enquiries", value: "franchise@premier-education.com", icon: "mail" },
    { label: "Call us", value: "0333 230 0051", icon: "phone" },
    { label: "Office hours", value: "Mon–Fri · 9:00am–5:00pm", icon: "clock" },
    { label: "Head office", value: "Tunbridge Wells, Kent, UK", icon: "pin" },
  ],

  meta: {
    home: {
      title: "Home",
      description:
        "Run your own Premier Education franchise. A proven childcare model, protected territory, and full support from day one.",
    },
    about: {
      title: "About the franchise",
      description:
        "Over 25 years we've built a model that works. Now we're looking for the right people to grow it.",
    },
    contact: {
      title: "Get the prospectus",
      description:
        "Tell us about yourself and we'll send you the full franchise prospectus within one working day.",
    },
  },
}
