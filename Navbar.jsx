import { useState } from 'react'
import { MapPin, Menu, MessageCircle, Phone, Sun, X } from 'lucide-react'
import { DEFAULT_WHATSAPP_MESSAGE, PHONE_DISPLAY, PHONE_LINK, whatsappLink } from '../data/site.js'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="bg-navy-950 text-blue-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-solar-400" aria-hidden="true" />
            Tetlow Road, Owerri, Imo State
          </p>
          <a href={PHONE_LINK} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-solar-300">
            <Phone className="h-3.5 w-3.5 text-solar-400" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Viamarie Tech Ltd home">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-solar-400">
              <Sun className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-extrabold tracking-wide text-navy-900 sm:text-lg">
                VIAMARIE <span className="text-solar-600">TECH</span> LTD
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Solar Energy · Owerri
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-navy-900 hover:text-solar-600">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-solar-400 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-card transition hover:bg-solar-300 focus:outline-none focus:ring-2 focus:ring-solar-500 focus:ring-offset-2 sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Get a Quote
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-navy-900 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="border-t border-slate-100 bg-white px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto grid max-w-7xl gap-1">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 font-semibold text-navy-900 hover:bg-navy-50"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-solar-400 px-5 py-3 font-bold text-navy-950"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Get a Quote on WhatsApp
              </a>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  )
}
