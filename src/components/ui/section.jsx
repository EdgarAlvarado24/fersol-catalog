import { motion } from 'framer-motion'

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function Section({ id, children, className = '', dark = false }) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${dark ? 'bg-slate-900/50' : ''} ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({ title, subtitle, badge, align = 'center' }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''}`}
    >
      {badge && (
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
            {badge}
          </span>
        </motion.div>
      )}
      <motion.h2
        variants={itemVariants}
        className="mt-4 text-3xl font-black tracking-tight text-white md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-4 max-w-2xl text-base text-slate-300 md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}

export function FadeIn({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
