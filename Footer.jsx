import { ArrowUp, MapPin, MessageCircle, Phone, Sun } from 'lucide-react'
import { ADDRESS, DEFAULT_WHATSAPP_MESSAGE, PHONE_DISPLAY, PHONE_LINK, whatsappLink } from '../data/site.js'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  'Solar Panel Installation',
  'Solar Inverter Systems',
  'Solar Battery Solutions',
  'Residential Solar Solutions',
  'Commercial Solar Solutions',
  'Solar System Maintenance',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <a href="#home" className="flex items-center gap-3" aria-label="Viamarie Tech Ltd home">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-solar-400">
              <Sun className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-extrabold text-white">VIAMARIE TECH LTD</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                Solar Energy · Owerri
              </span>
            </span>
          </a>
          <p className="mt-5 text-sm leading-6">
            Solar energy solutions for homes and businesses in Owerri and surrounding areas.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-display font-extrabold text-white">Quick Links</h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-solar-300">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display font-extrabold text-white">Services</h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service}>
                <a href="#services" className="hover:text-solar-300">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display font-extrabold text-white">Contact</h2>
          <ul className="mt-4 grid gap-4 text-sm leading-6">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-solar-400" aria-hidden="true" />
              {ADDRESS}
            </li>
            <li>
              <a href={PHONE_LINK} className="flex gap-3 hover:text-solar-300">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-solar-400" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-solar-300">
                <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-solar-400" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Viamarie Tech Ltd. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-semibold text-white hover:bg-white/10"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
