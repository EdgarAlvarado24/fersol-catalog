import { Fragment, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Download,
  Send,
  ShoppingCart,
  Sparkles,
  Search,
  SunSnow,
  Wifi,
  Calculator,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { products as defaultProducts, stats, benefits, phases, comparison } from "@/data/products";
import { useProducts } from "@/hooks/useProducts";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { WhatsAppButton, WhatsAppFab } from "@/components/whatsapp/WhatsAppButton";

const fallbackProduct = defaultProducts[1];

function App() {
  const { products } = useProducts();
  const [selected, setSelected] = useState(fallbackProduct);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("productos");

  const safeSelected = products.find(p => p.id === selected?.id) ?? products[0] ?? fallbackProduct;

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.category, p.power, p.voltage, p.battery, p.phase, ...p.features]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query, products]);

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
                      src={safeSelected.image}
                      alt={safeSelected.name}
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
                      <h3 className="text-2xl font-black">{safeSelected.name}</h3>
                      <p className="mt-1 max-w-md text-sm text-slate-200/80">{safeSelected.highlight}</p>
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
                        className={`text-left rounded-[1.75rem] border p-4 transition ${safeSelected.id === p.id ? "border-amber-400/40 bg-amber-400/10" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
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
                      <img src={safeSelected.image} alt={safeSelected.name} className="h-full w-full rounded-lg border border-white/10 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <Badge className="rounded-full bg-amber-400 text-slate-950">Ficha destacada</Badge>
                        <h4 className="mt-3 text-3xl font-black">{safeSelected.name}</h4>
                        <p className="mt-2 max-w-lg text-sm text-slate-200/85">{safeSelected.highlight}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Potencia", safeSelected.power],
                    ["Voltaje", safeSelected.voltage],
                    ["Batería", safeSelected.battery],
                    ["Fase", safeSelected.phase],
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
                      {safeSelected.features.map((f) => (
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
                    <Fragment key={r.model}>
                      <div className="bg-slate-950 p-4">{r.model}</div>
                      <div className="bg-slate-950 p-4">{r.use}</div>
                      <div className="bg-slate-950 p-4">{r.battery}</div>
                      <div className="bg-slate-950 p-4 text-amber-300">{r.note}</div>
                    </Fragment>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="venta" className="mt-8">
            <QuoteForm products={products} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-sm text-slate-300/80">
                <Send className="h-4 w-4 text-emerald-400" />
                ¿Prefieres contactarnos directo?
              </div>
              <WhatsAppButton />
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <WhatsAppFab />
    </div>
  );
}

export default App;
