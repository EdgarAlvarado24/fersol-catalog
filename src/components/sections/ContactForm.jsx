import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  User,
  MessageSquare,
  Send,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { Section, FadeIn } from '@/components/ui/section'
import { validateEmail, validatePhone, validateName, validateMessage } from '@/utils/validation'

// --- Constants ---

const contactInfo = [
  {
    icon: Mail,
    label: 'Correo electrónico',
    value: 'contacto@fersol.com',
    href: 'mailto:contacto@fersol.com',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+58 424-123-4567',
    href: 'tel:+584241234567',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Caracas, Venezuela',
    href: null,
  },
]

const INITIAL_FIELDS = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const INPUT_FIELDS = [
  { id: 'name', label: 'Nombre completo', placeholder: 'Tu nombre', type: 'text', icon: User, validate: validateName },
  { id: 'email', label: 'Correo electrónico', placeholder: 'tu@correo.com', type: 'email', icon: Mail, validate: validateEmail },
  { id: 'phone', label: 'Teléfono', placeholder: '+58 424-123-4567', type: 'tel', icon: Phone, validate: validatePhone },
]

// --- Sub-components ---

function ContactInfoItem({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="font-medium text-white">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a
        key={label}
        href={href}
        className="group block rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-200 hover:border-amber-400/30 hover:bg-white/10"
      >
        {content}
      </a>
    )
  }

  return (
    <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
      {content}
    </div>
  )
}

function SuccessScreen({ onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center"
    >
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/10">
        <CheckCircle2 className="h-10 w-10 text-emerald-400" />
      </div>
      <h3 className="text-2xl font-bold text-white">¡Mensaje enviado!</h3>
      <p className="mt-2 max-w-sm text-slate-300">
        Gracias por contactarnos. Te responderemos a la brevedad posible.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-white/20 hover:bg-white/10"
      >
        Enviar otro mensaje
      </button>
    </motion.div>
  )
}

// --- Main Component ---

export function ContactForm() {
  const [fields, setFields] = useState(INITIAL_FIELDS)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success

  const handleChange = (id, value) => {
    setFields((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Run all validations
    const newErrors = {}
    for (const field of INPUT_FIELDS) {
      const error = field.validate(fields[field.id])
      if (error) newErrors[field.id] = error
    }
    const msgError = validateMessage(fields.message)
    if (msgError) newErrors.message = msgError

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors({})
    setStatus('submitting')

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setStatus('success')
    setFields(INITIAL_FIELDS)
  }

  const handleReset = () => {
    setStatus('idle')
    setFields(INITIAL_FIELDS)
    setErrors({})
  }

  return (
    <Section id="contacto" dark>
      <FadeIn>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* --- Left: Info --- */}
            <div className="space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
                  Contacto
                </span>
                <div className="relative">
                  <div className="absolute -inset-x-4 -inset-y-2 bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
                  <h2 className="relative mt-4 text-3xl font-black tracking-tight text-white md:text-4xl lg:text-5xl">
                    Hablemos de tu{' '}
                    <span className="text-amber-400">proyecto solar</span>
                  </h2>
                </div>
                <p className="mt-4 max-w-lg text-base text-slate-300 md:text-lg">
                  Estamos listos para ayudarte a dar el paso hacia la energía
                  solar. Contáctanos y te asesoraremos sin compromiso.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <ContactInfoItem key={item.label} {...item} />
                ))}
              </div>
            </div>

            {/* --- Right: Form --- */}
            <div>
              {status === 'success' ? (
                <SuccessScreen onReset={handleReset} />
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
                >
                  <h3 className="text-lg font-bold text-white">
                    Envíanos un mensaje
                  </h3>

                  {/* Input fields */}
                  {INPUT_FIELDS.map((field) => {
                    const Icon = field.icon
                    const hasError = !!errors[field.id]
                    const errorId = `${field.id}-error`

                    return (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="sr-only">{field.label}</label>
                        <div className="relative">
                          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                            <Icon className="h-4 w-4" />
                          </span>
                          <input
                            id={field.id}
                            type={field.type}
                            placeholder={field.placeholder}
                            value={fields[field.id]}
                            onChange={(e) => handleChange(field.id, e.target.value)}
                            disabled={status === 'submitting'}
                            aria-required="true"
                            aria-describedby={hasError ? errorId : undefined}
                            className={`w-full rounded-xl border bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none focus:ring-1 ${
                              hasError
                                ? 'border-red-400/50 focus:border-red-400/50 focus:ring-red-400/30'
                                : 'border-white/10 focus:border-amber-400/50 focus:ring-amber-400/30'
                            } disabled:cursor-not-allowed disabled:opacity-50`}
                          />
                        </div>
                        {hasError && (
                          <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-400">
                            {errors[field.id]}
                          </p>
                        )}
                      </div>
                    )
                  })}

                  {/* Message textarea */}
                  <div>
                    <label htmlFor="message" className="sr-only">Mensaje</label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-3.5 text-slate-500">
                        <MessageSquare className="h-4 w-4" />
                      </span>
                      <textarea
                        id="message"
                        placeholder="Cuéntanos sobre tu proyecto..."
                        value={fields.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        disabled={status === 'submitting'}
                        rows={4}
                        aria-required="true"
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full rounded-xl border bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:outline-none focus:ring-1 resize-none ${
                          errors.message
                            ? 'border-red-400/50 focus:border-red-400/50 focus:ring-red-400/30'
                            : 'border-white/10 focus:border-amber-400/50 focus:ring-amber-400/30'
                        } disabled:cursor-not-allowed disabled:opacity-50`}
                      />
                    </div>
                    {errors.message && (
                      <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    aria-label="Enviar formulario de contacto"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-400/20 transition-all duration-200 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-400/25 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar mensaje
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
