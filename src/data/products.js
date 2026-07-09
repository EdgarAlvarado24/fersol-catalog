import {
  Home, SunMedium, Store, Factory, BatteryCharging,
  PanelTop, Cpu, PlugZap, Waves, Sparkles,
  ShieldCheck, Leaf, Gauge, Zap,
} from "lucide-react";

export const products = [
  {
    id: 1,
    name: "Fersol Hybrid 3K",
    category: "Residencial",
    power: "3 kW",
    voltage: "110/220 V",
    battery: "24 V",
    phase: "Split Phase",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    features: ["Senoidal pura", "MPPT integrado", "WiFi opcional", "60 Hz"],
    icon: Home,
    highlight: "Ideal para apartamentos y casas pequeñas.",
  },
  {
    id: 2,
    name: "Fersol Hybrid 5K",
    category: "Residencial",
    power: "5 kW",
    voltage: "110/220 V",
    battery: "48 V",
    phase: "Split Phase",
    image:
      "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=80",
    features: ["Alta eficiencia", "Modo UPS", "Red + solar", "Monitoreo LCD"],
    icon: SunMedium,
    highlight: "La opción más equilibrada para una vivienda familiar.",
  },
  {
    id: 3,
    name: "Fersol Hybrid 8K",
    category: "Comercial",
    power: "8 kW",
    voltage: "110/220 V",
    battery: "48 V",
    phase: "Split Phase",
    image:
      "https://images.unsplash.com/photo-1745321633881-d2d2218911bd?auto=format&fit=crop&w=1200&q=80",
    features: ["Doble MPPT", "Paralelizable", "Carga rápida", "Generador compatible"],
    icon: Store,
    highlight: "Pensado para comercios, oficinas y pequeños negocios.",
  },
  {
    id: 4,
    name: "Fersol Hybrid 12K",
    category: "Industrial",
    power: "12 kW",
    voltage: "110/220 V",
    battery: "48 V",
    phase: "Split Phase",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
    features: ["Alto rendimiento", "Protecciones avanzadas", "Red inteligente", "Escalabilidad"],
    icon: Factory,
    highlight: "Para cargas exigentes, talleres, galpones y comercios grandes.",
  },
  {
    id: 5,
    name: "Fersol Storage Pro",
    category: "Baterías",
    power: "Rack / Wall",
    voltage: "48 V",
    battery: "LFP",
    phase: "Modular",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    features: ["Ciclos largos", "BMS inteligente", "Montaje modular", "Seguridad LFP"],
    icon: BatteryCharging,
    highlight: "Almacenamiento seguro para respaldo y autoconsumo.",
  },
  {
    id: 6,
    name: "Fersol Solar Kit X",
    category: "Kits",
    power: "5 a 15 kW",
    voltage: "110/220 V",
    battery: "48 V",
    phase: "Completo",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    features: ["Paneles + inversor", "Protecciones", "Estructura", "Cableado"],
    icon: PanelTop,
    highlight: "Paquetes listos para vender según consumo y presupuesto.",
  },
];

export const stats = [
  { label: "Equipos listos", value: "6", icon: Cpu },
  { label: "Voltaje clave", value: "110/220 V", icon: PlugZap },
  { label: "Frecuencia", value: "60 Hz", icon: Waves },
  { label: "Soluciones", value: "Casa / Negocio / Industria", icon: Sparkles },
];

export const benefits = [
  {
    title: "Continuidad eléctrica",
    desc: "Mantén equipos esenciales activos durante cortes y fluctuaciones.",
    icon: ShieldCheck,
  },
  {
    title: "Ahorro inteligente",
    desc: "Reduce consumo de red usando solar y baterías en horario crítico.",
    icon: Leaf,
  },
  {
    title: "Crecimiento modular",
    desc: "Empieza con un kit base y amplía potencia o almacenamiento más adelante.",
    icon: Gauge,
  },
  {
    title: "Instalación adaptable",
    desc: "Compatible con red pública, planta eléctrica, baterías y paneles solares.",
    icon: Zap,
  },
];

export const phases = [
  { label: "Casa", value: "3K - 5K", icon: Home },
  { label: "Comercio", value: "8K - 12K", icon: Store },
  { label: "Industria", value: "12K+", icon: Factory },
];

export const comparison = [
  { model: "Fersol Hybrid 3K", use: "Apartamento / casa pequeña", battery: "24 V", note: "Base económica" },
  { model: "Fersol Hybrid 5K", use: "Vivienda familiar", battery: "48 V", note: "Más vendido" },
  { model: "Fersol Hybrid 8K", use: "Negocio / oficina", battery: "48 V", note: "Versátil" },
  { model: "Fersol Hybrid 12K", use: "Carga alta / taller", battery: "48 V", note: "Mayor potencia" },
];
