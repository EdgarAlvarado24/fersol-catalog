import { SunSnow, Mail, Phone, MapPin, Globe, Camera, Users, MessageCircle } from 'lucide-react'
import { FadeIn } from '@/components/ui/section'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cotizador', href: '#cotizador' },
  { label: 'Granjas', href: '#granjas' },
  { label: 'Paneles Caseros', href: '#paneles-caseros' },
  { label: 'Contacto', href: '#contacto' },
]

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'info@fersol.com', href: 'mailto:info@fersol.com' },
  { icon: Phone, label: 'Teléfono', value: '+1 555 0123', href: 'tel:+15550123' },
  { icon: MapPin, label: 'Dirección', value: 'Av. Solar 123, Ciudad', href: null },
]

const socialIcons = [
  { icon: Globe, label: 'Facebook' },
  { icon: Camera, label: 'Instagram' },
  { icon: Users, label: 'LinkedIn' },
  { icon: MessageCircle, label: 'Twitter' },
]

export function Footer() {
  return (
    <footer id="footer" className="border-t border-white/10 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Columna 1 — Logo + descripción */}
          <FadeIn className="space-y-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-3 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 transition-transform duration-300 group-hover:scale-105">
                <SunSnow className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-white">
                  Fersol
                </span>
                <span className="-mt-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-400/80">
                  Solar
                </span>
              </div>
            </a>
            <p className="text-sm leading-relaxed text-slate-400">
              Fersol Solar — Energía que transforma. Soluciones solares
              profesionales para hogares, empresas y grandes proyectos.
            </p>
          </FadeIn>

          {/* Columna 2 — Enlaces rápidos */}
          <FadeIn delay={0.1} className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-amber-400">
              Enlaces rápidos
            </h3>
            <ul className="space-y-3" aria-label="Enlaces de navegación">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-all duration-300 hover:text-amber-400 hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.35)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Columna 3 — Contacto */}
          <FadeIn delay={0.2} className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-amber-400">
              Contacto
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="group flex items-start gap-3 text-sm text-slate-400 transition-all duration-300 hover:text-amber-400 hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.35)]"
                    >
                      <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/70 transition-all duration-300 group-hover:text-amber-400 group-hover:drop-shadow-[0_0_6px_rgba(251,191,36,0.35)]" />
                      <span>{item.value}</span>
                    </a>
                  ) : (
                    <span className="flex items-start gap-3 text-sm text-slate-400">
                      <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-amber-400/70" />
                      <span>{item.value}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </FadeIn>

          {/* Columna 4 — Redes sociales */}
          <FadeIn delay={0.3} className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-amber-400">
              Redes sociales
            </h3>
            <div className="flex flex-wrap gap-3" aria-label="Redes sociales">
              {socialIcons.map((item) => (
                <span
                  key={item.label}
                  className="flex h-10 w-10 cursor-default items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-400 hover:shadow-lg hover:shadow-amber-400/20"
                  title={item.label}
                  aria-label={item.label}
                >
                  <item.icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Línea divisoria + Copyright */}
      <div className="border-t border-white/5 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
          <p className="text-center text-xs text-slate-500">
            &copy; 2025 Fersol Solar. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
