import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'
import { faq } from '@/data/site-content'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <Section id="faq">
      <div className="relative">
        <div className="absolute -inset-x-8 -inset-y-4 bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
        <SectionHeader
          badge="FAQ"
          title="Preguntas frecuentes"
        />
      </div>
      <FadeIn>
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`group rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-amber-400/20 bg-amber-400/[0.03] shadow-lg shadow-amber-400/5'
                    : 'border-white/10 bg-white/5 hover:border-amber-400/20 hover:bg-white/[0.07]'
                }`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left font-bold text-white transition-colors duration-200 hover:bg-white/5"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <HelpCircle className="h-5 w-5 shrink-0 text-amber-400" />
                  <span className="flex-1 text-base leading-snug">
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <ChevronDown className="h-5 w-5 shrink-0 text-amber-400" />
                  </motion.div>
                </button>
                <AnimatePresence mode="wait" initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                      id={`faq-answer-${index}`}
                    >
                      <div className="px-6 pb-5 pl-16 pr-6 text-base leading-relaxed text-slate-300">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </FadeIn>
    </Section>
  )
}
