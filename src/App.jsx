import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Download,
  Gauge,
  Leaf,
  PanelTop,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  SunMedium,
  Zap,
  Search,
  Waves,
  Factory,
  Home,
  Store,
  ArrowRight,
  Cpu,
  Wifi,
  SunSnow,
  PlugZap,
  Calculator,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const products = [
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

const stats = [
  { label: "Equipos listos", value: "6", icon: Cpu },
  { label: "Voltaje clave", value: "110/220 V", icon: PlugZap },
  { label: "Frecuencia", value: "60 Hz", icon: Waves },
  { label: "Soluciones", value: "Casa / Negocio / Industria", icon: Sparkles },
];

const benefits = [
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

const phases = [
  { label: "Casa", value: "3K - 5K", icon: Home },
  { label: "Comercio", value: "8K - 12K", icon: Store },
  { label: "Industria", value: "12K+", icon: Factory },
];

const comparison = [
  { model: "Fersol Hybrid 3K", use: "Apartamento / casa pequeña", battery: "24 V", note: "Base económica" },
  { model: "Fersol Hybrid 5K", use: "Vivienda familiar", battery: "48 V", note: "Más vendido" },
  { model: "Fersol Hybrid 8K", use: "Negocio / oficina", battery: "48 V", note: "Versátil" },
  { model: "Fersol Hybrid 12K", use: "Carga alta / taller", battery: "48 V", note: "Mayor potencia" },
];

function App() {
  const [selected, setSelected] = useState(products[1]);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("productos");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.category, p.power, p.voltage, p.battery, p.phase, ...p.features]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.18),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-6">
          <header className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20">
                <SunSnow className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-black tracking-tight md:text-3xl">Fersol Company</h1>
                  <Badge className="rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">Catálogo premium</Badge>
                </div>
                <p className="text-sm text-slate-300/80">Inversores, baterías, paneles y kits solares pensados para Venezuela.</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button className="rounded-2xl bg-amber-400 text-slate-950 hover:bg-amber-300">
                <Download className="mr-2 h-4 w-4" /> Descargar PDF
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/15 bg-white/5 hover:bg-white/10">
                <ShoppingCart className="mr-2 h-4 w-4" /> Solicitar cotización
              </Button>
            </div>
          </header>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 shadow-2xl">
              <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90">
                <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1">110/220 V</span>
                <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1">Split Phase</span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1">60 Hz</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Senoidal pura</span>
              </div>
              <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight md:text-6xl">
                Energía inteligente que <span className="text-amber-300">sí vende</span>.
              </h2>
              <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
                Un catálogo visual creado para que Fersol Company presente soluciones solares con estilo premium,
                foco comercial y una experiencia clara para clientes residenciales, negocios e industria.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <Icon className="h-5 w-5 text-amber-300" />
                      <div className="mt-3 text-2xl font-extrabold">{s.value}</div>
                      <div className="text-sm text-slate-300/80">{s.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="rounded-2xl bg-sky-500 text-white hover:bg-sky-400">
                  Ver catálogo <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="ghost" className="rounded-2xl bg-white/5 hover:bg-white/10">
                  <Calculator className="mr-2 h-4 w-4" /> Calcular sistema
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-white/5">
                <CardContent className="p-0">
                  <div className="relative h-72 overflow-hidden rounded-lg">
                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="h-full w-full rounded-lg border border-white/10 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                    <div className="absolute left-0 right-0 top-0 p-5">
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white/90 backdrop-blur">
                        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                        Imagen real de referencia
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-2xl font-black">{selected.name}</h3>
                      <p className="mt-1 max-w-md text-sm text-slate-200/80">{selected.highlight}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[2rem] border-white/10 bg-white/5">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <Search className="h-4 w-4 text-amber-300" />
                    <Input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Buscar por potencia, voltaje o categoría..."
                      className="h-12 rounded-2xl border-white/10 bg-slate-950/70 text-white placeholder:text-slate-400"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="grid h-auto w-full grid-cols-4 gap-2 rounded-2xl bg-white/5 p-2">
            <TabsTrigger value="productos" className="rounded-2xl data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950">
              Productos
            </TabsTrigger>
            <TabsTrigger value="beneficios" className="rounded-2xl data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950">
              Beneficios
            </TabsTrigger>
            <TabsTrigger value="comparativa" className="rounded-2xl data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950">
              Comparativa
            </TabsTrigger>
            <TabsTrigger value="venta" className="rounded-2xl data-[state=active]:bg-amber-400 data-[state=active]:text-slate-950">
              Venta rápida
            </TabsTrigger>
          </TabsList>

          <TabsContent value="productos" className="mt-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">Línea de productos Fersol</h3>
                    <p className="text-sm text-slate-300/75">Selecciona un equipo y muestra su ficha visual.</p>
                  </div>
                  <Badge className="rounded-full bg-white/5 border border-white/10 text-slate-200">{filtered.length} resultados</Badge>
                </div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((p) => {
                    const Icon = p.icon;
                    return (
                      <motion.button
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        key={p.id}
                        onClick={() => setSelected(p)}
                        className={`text-left rounded-[1.75rem] border p-4 transition ${selected.id === p.id ? "border-amber-400/40 bg-amber-400/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{p.category}</div>
                            <h4 className="mt-2 text-lg font-bold">{p.name}</h4>
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                            <Icon className="h-5 w-5 text-amber-300" />
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-200/85">
                          <div className="rounded-2xl bg-black/20 p-3">{p.power}</div>
                          <div className="rounded-2xl bg-black/20 p-3">{p.voltage}</div>
                          <div className="rounded-2xl bg-black/20 p-3">{p.battery}</div>
                          <div className="rounded-2xl bg-black/20 p-3">{p.phase}</div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {p.features.slice(0, 3).map((f) => (
                            <span key={f} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200/80">
                              {f}
                            </span>
                          ))}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-6">
                <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-white/5">
                  <CardContent className="p-0">
                    <div className="relative h-[420px] overflow-hidden rounded-lg">
                      <img src={selected.image} alt={selected.name} className="h-full w-full rounded-lg border border-white/10 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <Badge className="rounded-full bg-amber-400 text-slate-950">Ficha destacada</Badge>
                        <h4 className="mt-3 text-3xl font-black">{selected.name}</h4>
                        <p className="mt-2 max-w-lg text-sm text-slate-200/85">{selected.highlight}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Potencia", selected.power],
                    ["Voltaje", selected.voltage],
                    ["Batería", selected.battery],
                    ["Fase", selected.phase],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{k}</div>
                      <div className="mt-2 text-xl font-bold">{v}</div>
                    </div>
                  ))}
                </div>

                <Card className="rounded-[2rem] border-white/10 bg-white/5">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 text-amber-300">
                      <Wifi className="h-4 w-4" />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em]">Características principales</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selected.features.map((f) => (
                        <Badge key={f} className="rounded-full border border-white/10 bg-slate-950/70 text-slate-100">
                          {f}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="beneficios" className="mt-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <Card key={b.title} className="rounded-[2rem] border-white/10 bg-white/5">
                    <CardContent className="p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="mt-4 text-xl font-bold">{b.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-300/80">{b.desc}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {phases.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.label} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-6">
                    <Icon className="h-6 w-6 text-amber-300" />
                    <div className="mt-4 text-sm uppercase tracking-[0.2em] text-slate-400">{p.label}</div>
                    <div className="mt-2 text-2xl font-black">{p.value}</div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="comparativa" className="mt-8">
            <Card className="rounded-[2rem] border-white/10 bg-white/5">
              <CardContent className="p-0 overflow-hidden">
                <div className="grid grid-cols-4 gap-px bg-white/10 text-sm">
                  <div className="bg-slate-900 p-4 font-bold">Modelo</div>
                  <div className="bg-slate-900 p-4 font-bold">Uso ideal</div>
                  <div className="bg-slate-900 p-4 font-bold">Batería</div>
                  <div className="bg-slate-900 p-4 font-bold">Nota</div>
                  {comparison.map((r) => (
                    <React.Fragment key={r.model}>
                      <div className="bg-slate-950 p-4">{r.model}</div>
                      <div className="bg-slate-950 p-4">{r.use}</div>
                      <div className="bg-slate-950 p-4">{r.battery}</div>
                      <div className="bg-slate-950 p-4 text-amber-300">{r.note}</div>
                    </React.Fragment>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="venta" className="mt-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="rounded-[2rem] border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">Mensaje comercial</span>
                  </div>
                  <h3 className="mt-4 text-3xl font-black leading-tight">Tu energía, sin interrupciones.</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300/80">
                    Fersol Company presenta soluciones solares listas para vender con enfoque premium, útil para viviendas,
                    comercios y operaciones que necesitan respaldo eléctrico confiable.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button className="rounded-2xl bg-amber-400 text-slate-950 hover:bg-amber-300">Cotizar ahora</Button>
                    <Button variant="outline" className="rounded-2xl border-white/15 bg-white/5 hover:bg-white/10">
                      Ver más productos <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-[2rem] border-white/10 bg-white/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-amber-300">
                    <PanelTop className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em]">Próximos pasos</span>
                  </div>
                  <div className="mt-4 space-y-3 text-sm text-slate-300/80">
                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">1. Definir marca visual y colores de Fersol Company.</div>
                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">2. Añadir imágenes reales de fabricante o de tu inventario.</div>
                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">3. Generar versión PDF comercial.</div>
                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">4. Preparar versión para WhatsApp y web.</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default App;
