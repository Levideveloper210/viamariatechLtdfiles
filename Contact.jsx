import { useState } from 'react'
import { MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { ADDRESS, DEFAULT_WHATSAPP_MESSAGE, MAP_LINK, PHONE_DISPLAY, PHONE_LINK, whatsappLink } from '../data/site.js'

const INITIAL_FORM = {
  name: '',
  phone: '',
  location: '',
  propertyType: '',
  solution: '',
  message: '',
}

const inputClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-solar-500 focus:ring-2 focus:ring-solar-400/40'

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.'
    if (form.phone.replace(/\D/g, '').length < 7) nextErrors.phone = 'Please enter a valid phone number.'
    if (!form.location.trim()) nextErrors.location = 'Please enter your location.'
    if (!form.propertyType) nextErrors.propertyType = 'Please choose a property type.'
    if (!form.solution) nextErrors.solution = 'Please choose a solar solution.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const message = [
      'Hello Viamarie Tech Ltd, I visited your website and would like a solar quotation.',
      '',
      `Full name: ${form.name.trim()}`,
      `Phone number: ${form.phone.trim()}`,
      `Location: ${form.location.trim()}`,
      `Property type: ${form.propertyType}`,
      `Solar solution required: ${form.solution}`,
      form.message.trim() ? `Additional message: ${form.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    setSubmitted(true)
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-10 text-white shadow-soft sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-400">Ready to switch to solar?</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Tell us what you want to power.
            </h2>
            <p className="mt-4 leading-7 text-blue-100">
              Send your location and the appliances you want to run, and start your quotation conversation on
              WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-solar-400 px-7 py-3.5 font-bold text-navy-950 transition hover:bg-solar-300 lg:mt-0"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Get a Free Quote
          </a>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="Talk to Viamarie Tech Ltd"
              text="Call, message us on WhatsApp, or send the enquiry form and it will open in WhatsApp with your details ready."
            />

            <div className="mt-8 grid gap-4">
              <a href={PHONE_LINK} className="flex items-start gap-4 rounded-3xl border border-slate-100 p-5 shadow-card hover:border-solar-400">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-solar-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-500">Call us</span>
                  <span className="block font-display text-lg font-extrabold text-navy-900">{PHONE_DISPLAY}</span>
                </span>
              </a>

              <a
                href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 rounded-3xl border border-slate-100 p-5 shadow-card hover:border-solar-400"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#25d366] text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-500">WhatsApp</span>
                  <span className="block font-display text-lg font-extrabold text-navy-900">Chat and request a quote</span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-3xl border border-slate-100 p-5 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-solar-400/20 text-solar-600">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-500">Address</span>
                  <span className="block font-display font-extrabold leading-6 text-navy-900">{ADDRESS}</span>
                  <a href={MAP_LINK} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-solar-600 hover:text-navy-900">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Open in Google Maps
                  </a>
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="rounded-[2rem] border border-slate-100 bg-navy-50/60 p-6 shadow-card sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold text-navy-900">Request a quotation</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Complete the form and we will open WhatsApp with your enquiry ready to send.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold text-navy-900">Full name</label>
                <input id="name" name="name" value={form.name} onChange={updateField} className={inputClass} placeholder="Your full name" autoComplete="name" />
                {errors.name ? <p className="mt-2 text-sm font-medium text-red-600">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold text-navy-900">Phone number</label>
                <input id="phone" name="phone" value={form.phone} onChange={updateField} className={inputClass} placeholder="0800 000 0000" autoComplete="tel" inputMode="tel" />
                {errors.phone ? <p className="mt-2 text-sm font-medium text-red-600">{errors.phone}</p> : null}
              </div>

              <div>
                <label htmlFor="location" className="mb-2 block text-sm font-bold text-navy-900">Location</label>
                <input id="location" name="location" value={form.location} onChange={updateField} className={inputClass} placeholder="Area, town or city" />
                {errors.location ? <p className="mt-2 text-sm font-medium text-red-600">{errors.location}</p> : null}
              </div>

              <div>
                <label htmlFor="propertyType" className="mb-2 block text-sm font-bold text-navy-900">Property type</label>
                <select id="propertyType" name="propertyType" value={form.propertyType} onChange={updateField} className={inputClass}>
                  <option value="">Choose one</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
                {errors.propertyType ? <p className="mt-2 text-sm font-medium text-red-600">{errors.propertyType}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="solution" className="mb-2 block text-sm font-bold text-navy-900">Type of solar solution required</label>
                <select id="solution" name="solution" value={form.solution} onChange={updateField} className={inputClass}>
                  <option value="">Choose one</option>
                  <option>Solar Panel Installation</option>
                  <option>Solar Inverter System</option>
                  <option>Solar Battery Solution</option>
                  <option>Residential Solar Solution</option>
                  <option>Commercial Solar Solution</option>
                  <option>Solar System Maintenance</option>
                  <option>Not sure yet, I need advice</option>
                </select>
                {errors.solution ? <p className="mt-2 text-sm font-medium text-red-600">{errors.solution}</p> : null}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-bold text-navy-900">Additional message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  className={`${inputClass} min-h-32 resize-y`}
                  placeholder="Tell us what you want to power, for example lights, fans, fridge, TV or office equipment."
                />
              </div>
            </div>

            {submitted ? (
              <p className="mt-5 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-800" role="status">
                WhatsApp should now be open with your enquiry. Press send there to complete your request.
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-solar-400 px-7 py-3.5 font-bold text-navy-950 transition hover:bg-solar-300 focus:outline-none focus:ring-2 focus:ring-solar-500 focus:ring-offset-2 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Enquiry on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
