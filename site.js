export const BUSINESS_NAME = 'Viamarie Tech Ltd'
export const PHONE_DISPLAY = '0803 668 6409'
export const PHONE_LINK = 'tel:+2348036686409'
export const WHATSAPP_NUMBER = '2348036686409'
export const ADDRESS = 'Tetlow Road, Owerri 460281, Imo State, Nigeria'
export const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=Viamarie+Tech+Ltd+Tetlow+Road+Owerri+Imo+State+Nigeria'

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Viamarie Tech Ltd, I visited your website and would like to enquire about your solar energy solutions. Please assist me with a quotation.'

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80',
  heroCard:
    'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1000&q=80',
  about:
    'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1100&q=80',
  aboutSmall:
    'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
  why: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1100&q=80',
}

export const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative image of solar panels installed on a residential roof',
    label: 'Residential',
    title: 'Rooftop solar for homes',
  },
  {
    src: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative image of rows of solar panels under a bright sky',
    label: 'Solar Panels',
    title: 'Panel arrays and open sky',
  },
  {
    src: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative close view of a solar panel against a blue sky',
    label: 'Technology',
    title: 'Clean energy technology',
  },
  {
    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative image of solar panels in a field at sunset',
    label: 'Commercial',
    title: 'Larger solar installations',
  },
  {
    src: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative image of solar panels fitted to a building roof',
    label: 'Installation',
    title: 'Roof mounted systems',
  },
  {
    src: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative image of a technician working on a solar installation',
    label: 'Support',
    title: 'Installation and support',
  },
]
