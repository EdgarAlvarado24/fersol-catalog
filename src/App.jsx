import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { SectionSkeleton } from '@/components/ui/SectionSkeleton'
import { useAdminAuth } from '@/context/AdminAuthContext'
import { useSEO } from '@/hooks/useSEO'

// Above-the-fold (Header + Hero) stay eager; rest lazy-split.
const Services = lazy(() => import('@/components/sections/Services').then(m => ({ default: m.Services })))
const QuoteCalculator = lazy(() => import('@/components/sections/QuoteCalculator').then(m => ({ default: m.QuoteCalculator })))
const SolarFarm = lazy(() => import('@/components/sections/SolarFarm').then(m => ({ default: m.SolarFarm })))
const HomePanels = lazy(() => import('@/components/sections/HomePanels').then(m => ({ default: m.HomePanels })))
const FAQ = lazy(() => import('@/components/sections/FAQ').then(m => ({ default: m.FAQ })))
const ContactForm = lazy(() => import('@/components/sections/ContactForm').then(m => ({ default: m.ContactForm })))
const Footer = lazy(() => import('@/components/sections/Footer').then(m => ({ default: m.Footer })))

const AdminLogin = lazy(() => import('@/pages/AdminLogin'))
const AdminLayout = lazy(() => import('@/components/admin/AdminLayout'))
const AdminProducts = lazy(() => import('@/pages/AdminProducts'))
const AdminUsers = lazy(() => import('@/pages/AdminUsers'))

function AdminGuard({ children }) {
  const { user, loading } = useAdminAuth()
  if (loading) return <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Cargando...</div>
  if (!user || user.role !== 'admin') return <Navigate to="/admin/login" replace />
  return children
}

function HomePage() {
  useSEO()
  return (
    <>
      <Header />
      <Hero />
      <Suspense fallback={<SectionSkeleton />}><Services /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><QuoteCalculator /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><SolarFarm /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><HomePanels /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><FAQ /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><ContactForm /></Suspense>
      <Suspense fallback={<SectionSkeleton />}><Footer /></Suspense>
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-950 text-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/login" element={<Suspense fallback={<SectionSkeleton />}><AdminLogin /></Suspense>} />
          <Route path="/admin" element={<AdminGuard><Suspense fallback={<SectionSkeleton />}><AdminLayout /></Suspense></AdminGuard>}>
            <Route index element={<h1 className="text-2xl font-bold text-white">Dashboard — próximamente</h1>} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
        </Routes>
      </div>
    </ErrorBoundary>
  )
}
