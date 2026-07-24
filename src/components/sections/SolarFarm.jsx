import { motion } from 'framer-motion'
import { Ruler, HardHat, Activity, Check, ArrowRight } from 'lucide-react'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'

const services = [
  {
    id: 'design',
    icon: Ruler,
    title: 'Diseño e ingeniería',
    desc: 'Diseñamos granjas solares optimizadas para máxima eficiencia y rendimiento a largo plazo.',
    features: [
      'Estudios de viabilidad técnica y financiera',
      'Ingeniería de detalle y modelado 3D',
      'Optimización de layout y orientación',
    ],
  },
  {
    id: 'installation',
    icon: HardHat,
    title: 'Instalación EPC',
    desc: 'Ejecución llave en mano con los más altos estándares de calidad y seguridad industrial.',
    features: [
      'Gestión de permisos y regulaciones',
      'Construcción civil y montaje electromecánico',
      'Pruebas de puesta en marcha y comisionamiento',
    ],
  },
  {
    id: 'monitoring',
    icon: Activity,
    title: 'Monitoreo y operación',
    desc: 'Plataforma inteligente de monitoreo en tiempo real para maximizar la generación de energía.',
    features: [
      'Monitoreo remoto 24/7 con alertas inteligentes',
      'Mantenimiento predictivo y correctivo',
      'Reportes de desempeño y generación',
    ],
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

export function SolarFarm() {
  return (
    <Section id="granjas" dark>
      <div className="relative">
        <div className="absolute -inset-x-8 -inset-y-4 bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
        <SectionHeader
          badge="Granjas solares"
          title="Energía a escala industrial"
          subtitle="Soluciones integrales para grandes proyectos de generación solar fotovoltaica, desde la concepción hasta la operación."
        />
      </div>

      {/* Hero visual */}
      <FadeIn>
        <div className="relative mb-16 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950">
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(251,191,36,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.08),transparent_45%)]" />

          {/* Decorative solar panel grid — ponytail: two-tier repeating-gradient grid replaces 192 DOM nodes; no responsive col count, uniform tile at 4% opacity */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 1px, transparent 1px, transparent 24px),
                repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 1px, transparent 1px, transparent 24px),
                repeating-linear-gradient(0deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 72px),
                repeating-linear-gradient(90deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 72px)
              `,
            }}
          />

          {/* Content overlay */}
          <div className="relative flex flex-col items-center gap-6 px-8 py-16 text-center md:flex-row md:text-left md:py-20 lg:py-24">
            <div className="flex-1">
              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="text-2xl font-bold text-white md:text-3xl lg:text-4xl"
              >
                Proyectos de gran escala con{' '}
                <span className="text-amber-400">tecnología de punta</span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
                className="mt-4 text-sm text-slate-300 md:text-base"
              >
                Desde parques solares de 1 MW hasta proyectos utility-scale de
                100+ MW, ejecutamos cada fase con excelencia.
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="flex shrink-0 gap-6 md:gap-8"
            >
              <div className="group/card text-center transition-all duration-300 hover:scale-105 cursor-default">
                <div className="text-2xl font-black text-amber-400 md:text-3xl transition-all duration-300 group-hover/card:drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                  1 MW+
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Capacidad instalada
                </div>
              </div>
              <div className="group/card text-center transition-all duration-300 hover:scale-105 cursor-default">
                <div className="text-2xl font-black text-amber-400 md:text-3xl transition-all duration-300 group-hover/card:drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                  250+
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Proyectos ejecutados
                </div>
              </div>
              <div className="group/card text-center transition-all duration-300 hover:scale-105 cursor-default">
                <div className="text-2xl font-black text-amber-400 md:text-3xl transition-all duration-300 group-hover/card:drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]">
                  25 años
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  De vida útil
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </FadeIn>

      {/* Services grid */}
      <FadeIn>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:border-amber-400/30 hover:bg-white/10"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-amber-400/0 to-amber-400/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
                {/* Icon — glow on hover */}
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-amber-400/20">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="mb-2 text-lg font-bold text-white">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-sm leading-relaxed text-slate-300">
                  {service.desc}
                </p>

                {/* Features with green checks */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-400"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </FadeIn>

      {/* CTA */}
      <FadeIn>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="mt-12 text-center"
        >
          <a
            href="#cotizador"
            className="inline-flex items-center gap-3 rounded-2xl bg-amber-400 px-8 py-4 text-base font-bold text-slate-950 transition-all duration-200 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25 active:scale-[0.98]"
          >
            Cotizar granja solar
            <ArrowRight className="h-5 w-5" />
          </a>
        </motion.div>
      </FadeIn>
    </Section>
  )
}
