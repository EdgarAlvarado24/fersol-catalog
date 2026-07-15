import { BrowserRouter } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'

function AppContent() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <Hero />
      {/*
       * Las siguientes secciones se agregarán progresivamente:
       * <ServicesSection />       → id="servicios"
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
