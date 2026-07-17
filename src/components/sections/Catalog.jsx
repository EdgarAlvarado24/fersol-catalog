import { useState, useEffect, useMemo } from 'react'
import { Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { directus } from '@/lib/directus'

const categories = ['Todos', 'Residencial', 'Comercial', 'Industrial / Granja']

const mapCategory = (cat) => {
  const m = { Residencial: 'Residencial', Comercial: 'Comercial', Industrial: 'Industrial / Granja', Granja: 'Industrial / Granja' }
  return m[cat] || 'Residencial'
}

export function Catalog() {
  const [products, setProducts] = useState([])
  const [activeCat, setActiveCat] = useState('Todos')

  useEffect(() => {
    directus.get('/items/products?filter[status][_eq]=published')
      .then(r => setProducts(r.data))
      .catch(() => setProducts([]))
  }, [])

  const filtered = useMemo(() => {
    if (activeCat === 'Todos') return products
    return products.filter(p => mapCategory(p.category) === activeCat)
  }, [products, activeCat])

  const fmt = useMemo(() => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }), [])

  return (
    <Section id="catalogo" dark>
      <SectionHeader
        badge="Catálogo"
        title="Nuestros productos solares"
        subtitle="Explora nuestra gama completa de paneles, inversores y kits solares"
      />

      <FadeIn>
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCat === c
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FadeIn>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map(p => (
          <motion.div
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
            }}
          >
            <Card className="h-full overflow-hidden border-white/10 bg-white/5 transition-all hover:border-amber-400/30 hover:bg-white/10">
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-amber-400/20 to-amber-600/40">
                <Sun className="h-12 w-12 text-amber-400/60" />
              </div>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-0.5 text-xs font-medium text-amber-300">
                    {p.category}
                  </span>
                  {!p.in_stock && (
                    <span className="rounded-full bg-red-500/20 px-3 py-0.5 text-xs font-medium text-red-400">
                      Agotado
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white">{p.name}</h3>

                <p className="text-2xl font-black text-amber-400">
                  {fmt.format(Number(p.price))}
                </p>

                {p.features?.length > 0 && (
                  <ul className="space-y-1.5">
                    {p.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                <Button className="mt-2 w-full bg-amber-400 text-slate-950 hover:bg-amber-500">
                  Ver detalle
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
