import { MessageCircle } from 'lucide-react'
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from '../data/site.js'

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Viamarie Tech Ltd on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3.5 font-bold text-white shadow-soft transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-[#25d366] focus:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  )
}
