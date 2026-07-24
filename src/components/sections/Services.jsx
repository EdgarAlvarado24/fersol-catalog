import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'
import { services } from '@/data/site-content'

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

export function Services() {
  return (
    <Section id="servicios" dark>
      <SectionHeader
        badge="Servicios"
        title="Soluciones solares para cada necesidad"
        subtitle="Ofrecemos servicios integrales de energía solar, desde la asesoría inicial hasta la instalación y renta de equipos."
      />
      <FadeIn>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-500 hover:border-amber-400/30 hover:bg-white/10"
                aria-label={`Servicio: ${service.title}`}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-amber-400/0 to-amber-400/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
                {/* Icon — glow on hover */}
                <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-amber-400/20">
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

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-400"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </FadeIn>
    </Section>
  )
}
