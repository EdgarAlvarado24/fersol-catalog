import { lazy, Suspense } from 'react'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { SectionSkeleton } from '@/components/ui/SectionSkeleton'
import { useSEO } from '@/hooks/useSEO'

// Above-the-fold (Header + Hero) stay eager; rest lazy-split.
const Services = lazy(() => import('@/components/sections/Services').then(m => ({ default: m.Services })))
const QuoteCalculator = lazy(() => import('@/components/sections/QuoteCalculator').then(m => ({ default: m.QuoteCalculator })))
const SolarFarm = lazy(() => import('@/components/sections/SolarFarm').then(m => ({ default: m.SolarFarm })))
const HomePanels = lazy(() => import('@/components/sections/HomePanels').then(m => ({ default: m.HomePanels })))
const FAQ = lazy(() => import('@/components/sections/FAQ').then(m => ({ default: m.FAQ })))
const ContactForm = lazy(() => import('@/components/sections/ContactForm').then(m => ({ default: m.ContactForm })))
const Footer = lazy(() => import('@/components/sections/Footer').then(m => ({ default: m.Footer })))

export default function App() {
  useSEO()
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-950 text-white">
        <Header />
        <Hero />
        <Suspense fallback={<SectionSkeleton />}>
          <Services />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <QuoteCalculator />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <SolarFarm />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <HomePanels />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FAQ />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ContactForm />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <Footer />
        </Suspense>
      </div>
    </ErrorBoundary>
  )
}
