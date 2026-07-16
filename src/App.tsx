import { Navbar } from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { LogoStrip } from './components/LogoStrip/LogoStrip'
import { Stats } from './components/Stats/Stats'
import { Features } from './components/Features/Features'
import { Spotlight } from './components/Spotlight/Spotlight'
import { Testimonials } from './components/Testimonials/Testimonials'
import { Pricing } from './components/Pricing/Pricing'
import { CTA } from './components/CTA/CTA'
import { Footer } from './components/Footer/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Stats />
        <Features />
        <Spotlight />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
