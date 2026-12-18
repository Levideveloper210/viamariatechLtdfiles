import { CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react'
import { DEFAULT_WHATSAPP_MESSAGE, IMAGES, PHONE_LINK, whatsappLink } from '../data/site.js'

const TRUST_POINTS = [
  'Solar energy solutions',
  'Professional service',
  'Customer-focused support',
  'Reliable communication',
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-900 text-white">
      <img
        src={IMAGES.hero}
        alt="Solar panels under a bright sky"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-900/45" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-solar-300 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-solar-400" aria-hidden="true" />
            Premium Solar Energy · Owerri, Nigeria
          </p>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Power Your World With <span className="text-solar-400">Smarter Solar Energy.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
            Discover reliable solar energy solutions designed to give homes and businesses greater energy
            independence, dependable power and long-term value.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-solar-400 px-7 py-3.5 font-bold text-navy-950 shadow-soft transition hover:bg-solar-300 focus:outline-none focus:ring-2 focus:ring-solar-300 focus:ring-offset-2 focus:ring-offset-navy-900"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Get a Free Quote
            </a>
            <a
              href={PHONE_LINK}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-navy-900"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call Us
            </a>
          </div>

          <ul className="mt-9 grid max-w-2xl grid-cols-1 gap-3 text-sm font-medium text-blue-100 min-[420px]:grid-cols-2">
            {TRUST_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-solar-400" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <img
            src={IMAGES.heroCard}
            alt="Illustrative image of solar panels on a home roof"
            className="aspect-[4/3] w-full rounded-[2rem] border border-white/20 object-cover shadow-soft lg:aspect-[4/5]"
            loading="eager"
          />
          <div className="absolute -bottom-6 left-4 right-4 flex items-start gap-4 rounded-3xl bg-white p-5 text-navy-900 shadow-soft sm:left-6 sm:right-auto sm:max-w-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-solar-400/20 text-solar-600">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display font-extrabold">Tetlow Road, Owerri</span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">
                Serving customers in Owerri and surrounding areas.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
