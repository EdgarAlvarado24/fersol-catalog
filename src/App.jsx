import { BrowserRouter } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <main>
          <Hero />
          {/* Las siguientes secciones se agregarán aquí:
           * <ServicesSection />
           * <QuoteCalculator />
           * <SolarFarmSection />
           * <HomePanelsSection />
           * <ContactForm />
           * <FAQSection />
           * <Footer />
           */}
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
