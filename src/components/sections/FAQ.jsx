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
      <SectionHeader
        badge="FAQ"
        title="Preguntas frecuentes"
      />
      <FadeIn>
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/5"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left font-bold text-white transition-colors duration-200 hover:bg-white/5"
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
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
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
