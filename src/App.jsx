/**
 * App Component — PetPal SA
 *
 * Root component that assembles all page sections in order.
 * Uses semantic HTML structure: Navigation (fixed), then a <main>
 * element wrapping all content sections, followed by the Footer.
 */

import Navigation from './components/Navigation/Navigation'
import HeroSection from './components/HeroSection/HeroSection'
import ServicesSection from './components/ServicesSection/ServicesSection'
import WhyChooseUsSection from './components/WhyChooseUsSection/WhyChooseUsSection'
import TestimonialsSection from './components/TestimonialsSection/TestimonialsSection'
import GallerySection from './components/GallerySection/GallerySection'
import PricingSection from './components/PricingSection/PricingSection'
import ContactSection from './components/ContactSection/ContactSection'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <GallerySection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
