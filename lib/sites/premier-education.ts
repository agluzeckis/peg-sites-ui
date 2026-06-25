import type { SiteConfig } from "../site-config"

export const premierEducation: SiteConfig = {
  id: "premier-education",
  name: "Premier Education",

  gradients: {
    mint: "bg-gradient-to-br from-mint to-teal",
    lime: "bg-gradient-to-br from-[#CFE06A] to-[#9DB534]",
    teal: "bg-gradient-to-br from-[#00787F] to-[#004247]",
  },

  offerings: [
    {
      title: "Breakfast club",
      time: "From 7:30am",
      grad: "lime",
      desc: "A warm, calm start with a proper breakfast and time to ease into the day before school.",
    },
    {
      title: "After-school club",
      time: "Until 6:00pm",
      grad: "mint",
      desc: "Snacks, homework help and active play, finishing with a gentle wind-down before pick-up.",
    },
    {
      title: "Holiday wraparound",
      time: "Full days",
      grad: "teal",
      desc: "Reliable, full-day care in the school holidays — packed with fun, easy on your routine.",
    },
  ],
  offeringsSection: {
    eyebrow: "What we offer",
    heading: "Care that wraps neatly around the school day.",
  },

  values: [
    {
      title: "Peace of mind",
      icon: "shield",
      desc: "Consent-cleared, safeguarding-trained coaches. Every child, every session, looked after.",
    },
    {
      title: "Truly reliable",
      icon: "clock",
      desc: "Doors open on time, every time. Care you can build your working day around.",
    },
    {
      title: "Happy children",
      icon: "smile",
      desc: "A balance of energy and calm, so children come home settled, fed and ready for bed.",
    },
  ],
  valuesSection: {
    eyebrow: "Why families choose us",
    heading: "Built around busy families.",
  },

  stats: [
    { num: "20+", label: "Years caring for children" },
    { num: "1,000+", label: "Partner schools across the UK" },
    { num: "150k", label: "Children supported each year" },
    { num: "25k+", label: "5-star reviews from families" },
  ],

  promises: [
    {
      title: "Safe, always",
      icon: "shield",
      desc: "Safeguarding sits at the heart of everything. It's never an afterthought.",
    },
    {
      title: "Genuinely kind",
      icon: "heart",
      desc: "Coaches who know your child by name and notice when something's off.",
    },
    {
      title: "Wonderfully simple",
      icon: "check",
      desc: "One provider for breakfast, after-school and holidays. Zero headaches.",
    },
  ],

  contactDetails: [
    { label: "Call us", value: "0333 230 0050", icon: "phone" },
    { label: "Email us", value: "hello@premier-education.com", icon: "mail" },
    { label: "Head office", value: "Tunbridge Wells, Kent, UK", icon: "pin" },
    { label: "Office hours", value: "Mon–Fri · 8:00am–6:00pm", icon: "clock" },
  ],

  meta: {
    home: {
      title: "Home",
      description:
        "Reliable breakfast and after-school care that fits around your day. Happy, looked-after children — and one less thing to worry about.",
    },
    about: {
      title: "About us",
      description:
        "For over two decades we've helped schools and families give children the best start — active, happy and looked after, every single day.",
    },
    contact: {
      title: "Contact",
      description:
        "Let's find care that fits your family. Tell us about your school and we'll be in touch within one working day.",
    },
  },
}
