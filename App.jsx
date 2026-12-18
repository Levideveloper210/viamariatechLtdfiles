import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustAndAbout from './components/TrustAndAbout.jsx'
import Services from './components/Services.jsx'
import WhyAndGallery from './components/WhyAndGallery.jsx'
import ProcessAndFaq from './components/ProcessAndFaq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustAndAbout />
        <Services />
        <WhyAndGallery />
        <ProcessAndFaq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
