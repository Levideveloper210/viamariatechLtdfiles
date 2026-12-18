import { ArrowRight, CheckCircle2, HeartHandshake, MessagesSquare, ShieldCheck, Zap } from 'lucide-react'
import { DEFAULT_WHATSAPP_MESSAGE, IMAGES, whatsappLink } from '../data/site.js'

const TRUST = [
  {
    icon: Zap,
    title: 'Solar Energy Solutions',
    text: 'Solutions planned around the power needs of your home or business.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Service',
    text: 'A clear, professional approach from your first enquiry to installation.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Support',
    text: 'Support that listens first, then helps you choose with confidence.',
  },
  {
    icon: MessagesSquare,
    title: 'Reliable Communication',
    text: 'Reach the team quickly by phone or WhatsApp for a quotation.',
  },
]

const ABOUT_POINTS = [
  'Solar solutions for homes and businesses',
  'Clear discussion of your energy needs',
  'Quotation support through WhatsApp',
  'Based on Tetlow Road, Owerri',
]

export default function TrustAndAbout() {
  return (
    <>
      <section aria-label="Why customers enquire" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-solar-400">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-lg font-extrabold text-navy-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-28 bg-navy-50/60">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="relative">
            <img
              src={IMAGES.about}
              alt="Illustrative image of a technician working on a solar installation"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
              loading="lazy"
            />
            <img
              src={IMAGES.aboutSmall}
              alt="Illustrative close view of a solar panel"
              className="absolute -bottom-8 -right-2 hidden w-48 rounded-3xl border-8 border-white object-cover shadow-soft sm:block lg:-right-6"
              loading="lazy"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-600">About Us</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl">
              A solar energy partner for Owerri homes and businesses.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Viamarie Tech Ltd is a solar energy company based on Tetlow Road, Owerri, serving customers in
              Owerri and surrounding areas. We help customers explore solar options that fit how they actually
              use power, whether that is at home, in a shop, in an office or across a larger property.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              Start with a simple conversation. Tell us what you want to power, where you are located and what
              kind of solution you are considering, and we will help you take the next step toward a quotation.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm font-semibold text-navy-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-solar-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-bold text-white transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-900 focus:ring-offset-2"
            >
              Start your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
