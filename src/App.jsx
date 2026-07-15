import { BrowserRouter } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { QuoteCalculator } from '@/components/sections/QuoteCalculator'
import { SolarFarm } from '@/components/sections/SolarFarm'
import { HomePanels } from '@/components/sections/HomePanels'

function AppContent() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <Hero />
      <Services />
      <QuoteCalculator />
      <SolarFarm />
      <HomePanels />
      {/*
       * Próximas secciones:
       * <ContactForm />           → id="contacto"
       * <FAQSection />
       * <Footer />
       */}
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
