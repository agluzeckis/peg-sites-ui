"use client"

import { useState } from "react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-10 px-3">
        <div className="w-16 h-16 rounded-full bg-lime inline-flex items-center justify-center text-teal mb-[18px]">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5"/>
          </svg>
        </div>
        <h3 className="font-bold text-teal text-[1.875rem] leading-snug">Thanks — message received.</h3>
        <p className="text-fg2 mt-2 text-[1.125rem] font-medium">We'll be in touch within one working day.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-secondary mt-[22px]"
        >
          Send another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-[18px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[18px]">
        <div>
          <label className="text-sm font-bold text-charcoal block mb-[7px]">Your name</label>
          <input className="field" type="text" placeholder="Jane Smith" required />
        </div>
        <div>
          <label className="text-sm font-bold text-charcoal block mb-[7px]">Email</label>
          <input className="field" type="email" placeholder="jane@email.com" required />
        </div>
      </div>
      <div>
        <label className="text-sm font-bold text-charcoal block mb-[7px]">School name</label>
        <input className="field" type="text" placeholder="St Mary's Primary School" />
      </div>
      <div>
        <label className="text-sm font-bold text-charcoal block mb-[7px]">What are you looking for?</label>
        <textarea className="field resize-y" rows={4} placeholder="Tell us a little about what you need…" />
      </div>
      <button type="submit" className="btn-primary w-full">
        Send message
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </button>
    </form>
  )
}
