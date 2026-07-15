import { BrowserRouter } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'

function AppContent() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <Hero />
      <Services />
      {/*
       * Próximas secciones:
       * <QuoteCalculator />       → id="cotizador"
       * <SolarFarmSection />      → id="granjas"
       * <HomePanelsSection />     → id="paneles-caseros"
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
