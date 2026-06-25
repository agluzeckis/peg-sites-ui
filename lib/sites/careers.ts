import type { SiteConfig } from "../site-config"

export const careers: SiteConfig = {
  id: "careers",
  name: "Premier Careers",

  gradients: {
    mint: "bg-gradient-to-br from-mint to-teal",
    lime: "bg-gradient-to-br from-[#CFE06A] to-[#9DB534]",
    teal: "bg-gradient-to-br from-[#00787F] to-[#004247]",
  },

  offerings: [
    {
      title: "Sports Coach",
      time: "Part-time",
      grad: "lime",
      desc: "Lead active sessions for children aged 5–11 across breakfast and after-school clubs. No experience needed — we train you.",
    },
    {
      title: "Senior Coach",
      time: "Full-time",
      grad: "mint",
      desc: "Take ownership of a school programme, mentor junior coaches and build lasting relationships with families.",
    },
    {
      title: "Regional Manager",
      time: "Full-time",
      grad: "teal",
      desc: "Oversee a portfolio of school sites, support coach development and drive operational excellence across your region.",
    },
  ],
  offeringsSection: {
    eyebrow: "Roles available",
    heading: "Find your perfect role in childcare.",
  },

  values: [
    {
      title: "nON flexibility",
      icon: "clock",
      desc: "Work school hours, keep your evenings. Roles that fit your life, not the other way around.",
    },
    {
      title: "Proper training",
      icon: "shield",
      desc: "Safeguarding, first aid and sport coaching — fully funded, from day one.",
    },
    {
      title: "Genuine impact",
      icon: "heart",
      desc: "You'll know every child by name. That connection is what coaches say they love most.",
    },
  ],
  valuesSection: {
    eyebrow: "Why work with us",
    heading: "More than a job.",
  },

  stats: [
    { num: "500+", label: "Coaches employed" },
    { num: "20", label: "Regions across the UK" },
    { num: "95%", label: "Coach retention rate" },
    { num: "100%", label: "Training fully funded" },
  ],

  promises: [
    {
      title: "Paid training",
      icon: "check",
      desc: "Every qualification you need — safeguarding, first aid, sport — covered from day one.",
    },
    {
      title: "Career ladder",
      icon: "smile",
      desc: "Coach → Senior Coach → Manager. A clear path with structured support at every step.",
    },
    {
      title: "Flexible hours",
      icon: "clock",
      desc: "School-day hours that keep your evenings and weekends genuinely free.",
    },
  ],

  contactDetails: [
    { label: "Careers team", value: "careers@premier-education.com", icon: "mail" },
    { label: "Call us", value: "0333 230 0050", icon: "phone" },
    { label: "Office hours", value: "Mon–Fri · 8:00am–6:00pm", icon: "clock" },
    { label: "Head office", value: "Tunbridge Wells, Kent, UK", icon: "pin" },
  ],

  meta: {
    home: {
      title: "Home",
      description:
        "Launch a career in childcare with Premier Education. Flexible hours, fully funded training, and real impact.",
    },
    about: {
      title: "About us",
      description:
        "We've been training and supporting coaches across the UK for over 20 years. Here's what we stand for.",
    },
    contact: {
      title: "Apply now",
      description:
        "Ready to join the team? Send us your details and we'll be in touch within one working day.",
    },
  },
}
