import { ArrowRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { DEFAULT_WHATSAPP_MESSAGE, GALLERY, IMAGES, whatsappLink } from '../data/site.js'

const REASONS = [
  'Greater energy independence',
  'Reduced dependence on grid electricity',
  'Solutions for different energy needs',
  'Options for homes and businesses',
  'Clear quotation process',
  'Professional customer support',
  'Long-term energy planning',
  'Reliable communication',
  'Customer-focused service',
]

export default function WhyAndGallery() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-400">Why Choose Us</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Built around your energy needs, not a one-size-fits-all package.
            </h2>
            <p className="mt-5 leading-7 text-blue-100">
              Every home and business uses power differently. That is why the conversation starts with what you
              want to run, how long you need backup and what will give you long-term value.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {REASONS.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-sm font-semibold text-blue-50">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-solar-400 text-navy-950">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {reason}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-solar-400 px-6 py-3 font-bold text-navy-950 transition hover:bg-solar-300 focus:outline-none focus:ring-2 focus:ring-solar-300 focus:ring-offset-2 focus:ring-offset-navy-900"
            >
              Start your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative">
            <img
              src={IMAGES.why}
              alt="Illustrative image of a professional working on an electrical installation"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft sm:aspect-[4/3] lg:aspect-[4/5]"
              loading="lazy"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/95 p-5 text-navy-900 shadow-soft backdrop-blur sm:right-auto sm:max-w-xs">
              <p className="font-display font-extrabold">Not sure what size you need?</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Message us with the appliances you want to power and we will help you start.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-28 bg-navy-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Solar Gallery"
            title="See the kind of solar setups customers ask about"
            text="These are illustrative images only, shown until genuine Viamarie Tech Ltd project photographs are supplied. They are not presented as completed company projects."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((item) => (
              <figure key={item.title} className="group overflow-hidden rounded-3xl bg-white shadow-card">
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-solar-600">{item.label}</p>
                  <p className="mt-1 font-display font-extrabold text-navy-900">{item.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
