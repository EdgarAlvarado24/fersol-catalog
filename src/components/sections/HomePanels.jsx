import { TrendingUp, Zap, Smartphone, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'
import { testimonials } from '@/data/site-content'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Ahorro real',
    desc: 'Reduce tu factura de luz hasta un 70% desde el primer mes. Recupera tu inversión en pocos años y genera energía limpia para tu hogar.',
  },
  {
    icon: Zap,
    title: 'Fácil instalación',
    desc: 'Instalación llave en mano en menos de 48 horas. Sin obras mayores, sin complicaciones. Nuestros técnicos certificados se encargan de todo.',
  },
  {
    icon: Smartphone,
    title: 'Monitoreo desde tu celular',
    desc: 'Sigue en tiempo real la generación de energía, consumo y ahorro desde la palma de tu mano. Control total vía app.',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function HomePanels() {
  return (
    <Section id="paneles-caseros" dark>
      <SectionHeader
        badge="Paneles caseros"
        title="Tu hogar, tu propia energía"
        subtitle="Convierte tu casa en una central de energía limpia. Ahorra desde el día uno con paneles solares diseñados para hogares."
      />

      {/* Benefits Grid */}
      <FadeIn>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:border-amber-400/30 hover:bg-white/10"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-amber-400/0 to-amber-400/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-amber-400/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {benefit.desc}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </FadeIn>

      {/* Testimonials */}
      <FadeIn>
        <div className="mb-12 mt-16 text-center">
          <h3 className="mb-2 text-2xl font-bold text-white">
            Lo que dicen nuestros clientes
          </h3>
          <p className="text-slate-300">
            Hogares que ya disfrutan de energía solar
          </p>
        </div>
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.slice(0, 2).map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              {/* Stars */}
              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < t.rating ? 'text-amber-400' : 'text-slate-600'
                    }`}
                    fill={i < t.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              {/* Quote */}
              <p className="mb-4 text-sm leading-relaxed italic text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </p>
              {/* Author */}
              <div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* CTA */}
      <FadeIn className="text-center">
        <a
          href="#cotizador"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-8 py-3 text-sm font-bold text-slate-950 transition-all duration-300 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/25"
        >
          Calcula tu ahorro
        </a>
      </FadeIn>
    </Section>
  )
}
