import { BrowserRouter } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { QuoteCalculator } from '@/components/sections/QuoteCalculator'
import { SolarFarm } from '@/components/sections/SolarFarm'
import { HomePanels } from '@/components/sections/HomePanels'
import { FAQ } from '@/components/sections/FAQ'
import { ContactForm } from '@/components/sections/ContactForm'
import { Footer } from '@/components/sections/Footer'

function AppContent() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <Hero />
      <Services />
      <QuoteCalculator />
      <SolarFarm />
      <HomePanels />
      <FAQ />
      <ContactForm />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
