import { useState } from "react";
import { Calculator, Download, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createQuote, getWhatsAppLink } from "@/services/api";

export function QuoteForm({ products }) {
  const [step, setStep] = useState("select");
  const [cart, setCart] = useState([]);
  const [cliente, setCliente] = useState({ nombre: "", telefono: "", email: "" });
  const [, setQuoteResult] = useState(null);

  function toggleProduct(product) {
    setCart(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, { ...product, quantity: 1 }]
    );
  }

  function updateQuantity(id, qty) {
    setCart(prev => prev.map(p => p.id === id ? { ...p, quantity: Math.max(1, qty) } : p));
  }

  function total() {
    return cart.reduce((sum, p) => sum + p.quantity * (p.price || 100), 0);
  }

  async function handleSubmit() {
    const result = await createQuote(cart, cliente);
    setQuoteResult(result);
    setStep("done");
  }

  if (step === "done") {
    return (
      <Card className="rounded-[2rem] border-white/10 bg-white/5">
        <CardContent className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
            <Send className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-black">Cotización enviada</h3>
          <p className="mt-2 text-sm text-slate-300/80">
            Recibirás una respuesta pronto. Mientras tanto, puedes compartir el catálogo por WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              className="rounded-2xl bg-amber-400 text-slate-950 hover:bg-amber-300"
              onClick={() => { setStep("select"); setCart([]); setQuoteResult(null); }}
            >
              Nueva cotización
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-white/15 bg-white/5 hover:bg-white/10"
              onClick={() => window.open(getWhatsAppLink(
                `Hola, solicité una cotización de productos Fersol. Mi número es ${cliente.telefono}.`
              ), "_blank")}
            >
              <Send className="mr-2 h-4 w-4" /> Seguir por WhatsApp
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="rounded-[2rem] border-white/10 bg-white/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-amber-300">
            <Calculator className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Seleccionar productos</span>
          </div>
          <div className="mt-4 max-h-80 space-y-2 overflow-y-auto">
            {products.map(p => {
              const inCart = cart.find(c => c.id === p.id);
              return (
                <div
                  key={p.id}
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3 transition ${inCart ? "border-amber-400/40 bg-amber-400/10" : "border-white/10 bg-slate-950/50 hover:bg-white/5"}`}
                  onClick={() => toggleProduct(p)}
                >
                  <div>
                    <div className="text-sm font-bold">{p.name}</div>
                    <div className="text-xs text-slate-400">{p.power} · {p.voltage}</div>
                  </div>
                  {inCart && (
                    <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                      <button
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm"
                        onClick={() => updateQuantity(p.id, inCart.quantity - 1)}
                      >-</button>
                      <span className="w-6 text-center text-sm font-bold">{inCart.quantity}</span>
                      <button
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm"
                        onClick={() => updateQuantity(p.id, inCart.quantity + 1)}
                      >+</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {cart.length > 0 && (
            <div className="mt-4 rounded-2xl bg-slate-950/70 p-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">{cart.length} producto(s)</span>
                <span className="font-bold text-amber-300">$ {total().toLocaleString()}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-[2rem] border-white/10 bg-white/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-amber-300">
            <Download className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Tus datos</span>
          </div>
          <div className="mt-4 space-y-3">
            <Input
              placeholder="Nombre completo"
              value={cliente.nombre}
              onChange={e => setCliente(prev => ({ ...prev, nombre: e.target.value }))}
              className="h-12 rounded-2xl border-white/10 bg-slate-950/70 text-white placeholder:text-slate-400"
            />
            <Input
              placeholder="Teléfono / WhatsApp"
              value={cliente.telefono}
              onChange={e => setCliente(prev => ({ ...prev, telefono: e.target.value }))}
              className="h-12 rounded-2xl border-white/10 bg-slate-950/70 text-white placeholder:text-slate-400"
            />
            <Input
              placeholder="Email (opcional)"
              value={cliente.email}
              onChange={e => setCliente(prev => ({ ...prev, email: e.target.value }))}
              className="h-12 rounded-2xl border-white/10 bg-slate-950/70 text-white placeholder:text-slate-400"
            />
            <Button
              className="w-full rounded-2xl bg-amber-400 text-slate-950 hover:bg-amber-300"
              disabled={cart.length === 0 || !cliente.nombre || !cliente.telefono}
              onClick={handleSubmit}
            >
              <Send className="mr-2 h-4 w-4" /> Solicitar cotización
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
