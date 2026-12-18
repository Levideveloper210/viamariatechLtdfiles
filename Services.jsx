import { ArrowRight, BatteryCharging, Building2, Home, PlugZap, Sun, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { whatsappLink } from '../data/site.js'

const SERVICES = [
  {
    icon: Sun,
    title: 'Solar Panel Installation',
    text: 'Panel installation planned for your roof, your space and the energy you want to generate.',
  },
  {
    icon: PlugZap,
    title: 'Solar Inverter Systems',
    text: 'Inverter systems that help convert and manage solar power for everyday use.',
  },
  {
    icon: BatteryCharging,
    title: 'Solar Battery Solutions',
    text: 'Battery options for storing energy and using it when you need it most.',
  },
  {
    icon: Home,
    title: 'Residential Solar Solutions',
    text: 'Home solar solutions shaped around your appliances, rooms and daily routine.',
  },
  {
    icon: Building2,
    title: 'Commercial Solar Solutions',
    text: 'Solar planning for shops, offices and businesses that need dependable power.',
  },
  {
    icon: Wrench,
    title: 'Solar System Maintenance',
    text: 'Support with checking, maintaining and improving an existing solar system.',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow="What We Do"
          title="Solar solutions, end-to-end"
          text="From your first enquiry to a solution that fits your energy needs, explore the main ways Viamarie Tech Ltd can help."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-solar-400/20 text-solar-600 transition group-hover:bg-navy-900 group-hover:text-solar-400">
                <service.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-xl font-extrabold text-navy-900">{service.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{service.text}</p>
              <a
                href={whatsappLink(
                  `Hello Viamarie Tech Ltd, I visited your website and would like to enquire about ${service.title}. Please assist me with a quotation.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-solar-600"
                aria-label={`Enquire about ${service.title} on WhatsApp`}
              >
                Enquire on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
