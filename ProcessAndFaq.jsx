import { useState } from 'react'
import { MessageCircle, Minus, Plus } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from '../data/site.js'

const STEPS = [
  {
    title: 'Contact Us',
    text: 'Call us or send a WhatsApp message to start the conversation.',
  },
  {
    title: 'Discuss Your Energy Needs',
    text: 'Tell us your location and the appliances or equipment you want to power.',
  },
  {
    title: 'Receive a Solar Solution and Quotation',
    text: 'We discuss a suitable solar direction and prepare a quotation for you.',
  },
  {
    title: 'Proceed With Installation',
    text: 'When you are ready, agree the next steps and proceed with installation.',
  },
]

const FAQS = [
  {
    question: 'How does a solar energy system work?',
    answer:
      'Solar panels generate electricity from sunlight. An inverter helps convert and manage that power for use in your home or business, and batteries can store energy for use later, including when sunlight is low.',
  },
  {
    question: 'Can solar power run an entire house?',
    answer:
      'It depends on the size of the system and what you want to run at the same time. A system should be planned around your actual appliances, especially larger loads, so the solution matches your needs.',
  },
  {
    question: 'What size solar system do I need?',
    answer:
      'The right size depends on the appliances you want to power, how many of them run together and how long you need backup. Send us that information on WhatsApp and we can help you start the sizing conversation.',
  },
  {
    question: 'How long do solar batteries last?',
    answer:
      'Battery life depends on the battery type, how deeply it is discharged, how often it cycles and how well the system is maintained. Ask us about the options available for your budget and usage pattern.',
  },
  {
    question: 'Can I request a quotation?',
    answer:
      'Yes. Use any Get a Quote button on this website, call 0803 668 6409, or complete the enquiry form below. The form sends your details to us through WhatsApp.',
  },
  {
    question: 'Does Viamarie Tech Ltd serve customers outside Owerri?',
    answer:
      'Viamarie Tech Ltd is based in Owerri and serves customers in Owerri and surrounding areas. If you are outside Owerri, message us with your location so we can confirm what is possible for your enquiry.',
  },
]

export default function ProcessAndFaq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="How It Works"
            title="Getting started is simple"
            text="No complicated first step. Start with a message, then build the solution around your real energy needs."
          />

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-3xl border border-slate-100 bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 font-display text-lg font-extrabold text-solar-400">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-extrabold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-28 bg-navy-50/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Questions"
              title="Frequently asked questions"
              text="Useful answers before you request a quotation. For advice on your own property, message us with your location and what you want to power."
            />
            <a
              href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-bold text-white transition hover:bg-navy-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>

          <div className="grid gap-4 lg:col-span-7">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <article key={faq.question} className="overflow-hidden rounded-3xl bg-white shadow-card">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-extrabold text-navy-900">{faq.question}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-solar-400/20 text-solar-600">
                      {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                    </span>
                  </button>
                  {isOpen ? <p className="px-6 pb-6 text-sm leading-7 text-slate-600">{faq.answer}</p> : null}
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
