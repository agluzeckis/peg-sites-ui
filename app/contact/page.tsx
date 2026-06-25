import type { Metadata } from "next"

import { getSite } from "@/lib/site"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { Icon } from "@/components/icon"

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  return { title: site.meta.contact.title, description: site.meta.contact.description }
}

export default async function ContactPage() {
  const { contactDetails } = await getSite()
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's find care that fits your family."
        subtitle="Tell us a little about your school and we'll be in touch within one working day. No hard sell — just a friendly chat."
        titleWidth="max-w-[720px]"
      />

      {/* Form + details */}
      <section className="bg-white pt-14 md:pt-[72px] pb-16 md:pb-[84px]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.2fr_.8fr] gap-10 md:gap-14 items-start">
          <div className="bg-white border border-hairline rounded-card shadow-[0_1px_2px_rgba(66,77,93,.08)] p-6 md:p-8">
            <ContactForm />
          </div>
          <div className="flex flex-col gap-[22px]">
            {contactDetails.map((d) => (
              <div key={d.label} className="flex gap-4 items-start">
                <div className="shrink-0 w-[46px] h-[46px] rounded-xl bg-mint flex items-center justify-center text-teal">
                  <Icon name={d.icon} />
                </div>
                <div>
                  <p className="text-sm font-bold text-charcoal">{d.label}</p>
                  <p className="text-fg2 mt-0.5 text-[1.125rem] font-medium">{d.value}</p>
                </div>
              </div>
            ))}
            <div className="bg-teal rounded-card p-6 text-white mt-1">
              <h3 className="font-bold text-white text-[1.25rem] leading-snug">Already a Premier family?</h3>
              <p className="text-white/85 text-[15px] leading-relaxed mt-2">
                Manage bookings and update details in your parent account.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

