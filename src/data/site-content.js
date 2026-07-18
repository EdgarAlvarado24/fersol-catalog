import { Sun, Building2, Calculator, Shield, Zap, Leaf, TrendingUp } from 'lucide-react'

export const services = [
  {
    id: 'renta',
    icon: Building2,
    title: 'Renta de Paneles',
    desc: 'Renta paneles solares para eventos, proyectos temporales o pruebas piloto. Sin inversión inicial.',
    features: ['Contratos flexibles', 'Mantenimiento incluido', 'Instalación y retiro'],
  },
  {
    id: 'instalacion',
    icon: Zap,
    title: 'Instalación Profesional',
    desc: 'Instalación llave en mano por técnicos certificados. Desde paneles caseros hasta granjas industriales.',
    features: ['Ingeniería certificada', 'Permisos y trámites', 'Garantía de obra'],
  },
  {
    id: 'cotizacion',
    icon: Calculator,
    title: 'Cotización Inteligente',
    desc: 'Cotiza desde un panel para tu hogar hasta una granja solar completa. Presupuesto en minutos.',
    features: ['Precio en tiempo real', 'ROI estimado', 'Compara configuraciones'],
  },
  {
    id: 'asesoria',
    icon: Shield,
    title: 'Asesoría Energética',
    desc: 'Diagnóstico personalizado de tu consumo energético. Te guiamos en la mejor solución solar para tu hogar o empresa.',
    features: ['Auditoría energética', 'Estudio de viabilidad', 'Acompañamiento continuo'],
  },
]

export const stats = [
  { value: '150+', label: 'Proyectos completados', icon: Shield },
  { value: '98%', label: 'Satisfacción', icon: TrendingUp },
  { value: '12', label: 'Años de experiencia', icon: Leaf },
  { value: '5MW+', label: 'Capacidad instalada', icon: Sun },
]

export const testimonials = [
  {
    name: 'Carlos Méndez',
    role: 'Hotel Costa del Sol',
    quote: 'Redujimos nuestra factura eléctrica en un 70% desde el primer mes. La instalación fue rápida y profesional.',
    rating: 5,
  },
  {
    name: 'María Rodríguez',
    role: 'Residencia familiar',
    quote: 'El cotizador me permitió elegir exactamente lo que necesitaba para mi casa. Proceso transparente y sin sorpresas.',
    rating: 5,
  },
  {
    name: 'Grupo AgroSolar',
    role: 'Granja solar 2MW',
    quote: 'Ejecutaron una granja solar de 2MW en tiempo récord. El monitoreo remoto nos da total control.',
    rating: 5,
  },
]

export const faq = [
  {
    q: '¿Cuánto cuesta instalar paneles solares en una casa?',
    a: 'Depende del consumo y el espacio disponible. Usa nuestro cotizador para obtener un presupuesto exacto en minutos. Una instalación residencial típica oscila entre $3,000 y $12,000 USD.',
  },
  {
    q: '¿Cuánto tiempo toma instalar una granja solar?',
    a: 'Una granja solar de 1MW puede instalarse en 4-8 semanas, incluyendo estudios de suelo, permisos, instalación y conexión a la red.',
  },
  {
    q: '¿Ofrecen financiamiento?',
    a: 'Sí, trabajamos con múltiples opciones de financiamiento tanto para residencial como para proyectos comerciales e industriales.',
  },
  {
    q: '¿Qué mantenimiento requieren los paneles solares?',
    a: 'Mantenimiento mínimo: limpieza 2 veces al año y revisión anual del sistema. Los paneles tienen una vida útil de 25-30 años.',
  },
  {
    q: '¿Puedo rentar paneles solares?',
    a: 'Sí, ofrecemos renta para eventos, proyectos temporales y pruebas piloto. Incluye instalación, mantenimiento y retiro.',
  },
]
