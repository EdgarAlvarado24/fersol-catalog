import { useEffect } from 'react'

const DEFAULT_SEO = {
  title: 'Fersol Solar — Energía Solar Profesional | Cotización, Renta e Instalación',
  description: 'Desde un panel casero hasta granjas solares completas. Cotiza, renta o instala paneles solares con Fersol.',
  ogTitle: 'Fersol Solar — Energía Solar Profesional',
  ogDescription: 'Cotiza, renta o instala paneles solares con Fersol.',
  ogType: 'website',
  themeColor: '#fbbf24',
}

const upsertMeta = (selector, attrs, content) => {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// ponytail: single static config — add per-route overrides (passing seo in) when routes exist
export const useSEO = (seo = DEFAULT_SEO) => {
  useEffect(() => {
    document.title = seo.title
    upsertMeta('meta[name="description"]', { name: 'description' }, seo.description)
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.ogTitle)
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.ogDescription)
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, seo.ogType)
    upsertMeta('meta[name="theme-color"]', { name: 'theme-color' }, seo.themeColor)
  }, [seo.title, seo.description, seo.ogTitle, seo.ogDescription, seo.ogType, seo.themeColor])
}

export default useSEO
