import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Building2,
  Factory,
  Sun,
  Zap,
  Leaf,
  TrendingUp,
  DollarSign,
  BarChart3,
  ArrowRight,
  Calculator,
} from 'lucide-react'
import { Section, SectionHeader, FadeIn } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PANEL_TYPES, SERVICE_TYPES, calculateQuote } from '@/data/calculator'

// --- Constants ---

const ELECTRICITY_RATE = 0.12 // USD per kWh (avg.)

const SCALES = [
  { id: 'residential', label: 'Para tu hogar', icon: Home },
  { id: 'commercial', label: 'Para tu negocio', icon: Building2 },
  { id: 'industrial', label: 'Granja solar', icon: Factory },
]

// --- Helpers ---

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)

const formatNumber = (value) =>
  new Intl.NumberFormat('en-US').format(value)

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

// --- Sub-components ---

function ScaleTab({ scale, isActive, onClick }) {
  const Icon = scale.icon
  return (
    <button
      onClick={() => onClick(scale.id)}
      className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-300 sm:px-4 sm:py-3.5 sm:text-base ${
        isActive
          ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20'
          : 'border border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white'
      }`}
    >
      <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${isActive ? 'text-slate-950' : ''}`} />
      <span>{scale.label}</span>
    </button>
  )
}

function ServiceOption({ type, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(type.id)}
      className={`relative flex flex-1 flex-col items-center gap-1 rounded-xl px-3 py-3 text-center text-sm font-medium transition-all duration-300 sm:px-4 sm:py-3.5 ${
        isActive
          ? 'bg-amber-400/10 border-2 border-amber-400 text-amber-300'
          : 'border border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white'
      }`}
    >
      <span className="font-semibold">{type.label}</span>
      <span className="text-xs text-slate-500">{type.desc}</span>
    </button>
  )
}

function ResultRow({ icon: Icon, label, value, accent = false }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 transition-colors hover:border-white/10">
      <div className="flex items-center gap-3">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
          accent ? 'bg-amber-400/10 text-amber-400' : 'bg-white/5 text-slate-400'
        }`}>
          <Icon className="h-4 w-4" />
        </div>
        <span className="text-sm text-slate-300">{label}</span>
      </div>
      <span className={`text-sm font-bold tabular-nums ${
        accent ? 'text-amber-300' : 'text-white'
      }`}>
        {value}
      </span>
    </div>
  )
}

// --- Main Component ---

export function QuoteCalculator() {
  const [scale, setScale] = useState('residential')
  const [panelCount, setPanelCount] = useState(6)
  const [serviceType, setServiceType] = useState('purchase')

  // Current scale config
  const panelConfig = PANEL_TYPES[scale]

  const handleScaleChange = useCallback((newScale) => {
    setScale(newScale)
    const cfg = PANEL_TYPES[newScale]
    // Clamp panel count to new scale range
    setPanelCount((prev) => clamp(prev, cfg.minPanels, Math.min(cfg.maxPanels, cfg.minPanels + 20)))
  }, [])

  const handlePanelCount = useCallback((value) => {
    const num = Number(value)
    if (!isNaN(num)) {
      setPanelCount(clamp(num, panelConfig.minPanels, panelConfig.maxPanels))
    }
  }, [panelConfig.minPanels, panelConfig.maxPanels])

  // Memoized quote calculation
  const quote = useMemo(() => {
    const result = calculateQuote({
      panelType: scale,
      panelCount,
      serviceType,
      months: 60,
    })
    if (!result) return null

    // Derive additional financial metrics
    const monthlySavings = Math.round(result.estimatedKwhPerMonth * ELECTRICITY_RATE * 100) / 100
    const annualSavings = Math.round(monthlySavings * 12 * 100) / 100
    const totalPowerKw = result.totalWattage / 1000
    const co2TonsPerYear = Math.round((result.co2SavingsKgPerYear / 1000) * 100) / 100

    let paybackYears = null
    let roi = null

    if (serviceType === 'purchase' && annualSavings > 0) {
      paybackYears = Math.round((result.total / annualSavings) * 10) / 10
      roi = Math.round((annualSavings / result.total) * 1000) / 10
    } else if (serviceType === 'financing' && annualSavings > 0) {
      // For financing, payback considers total paid including interest
      paybackYears = Math.round((result.total / annualSavings) * 10) / 10
      roi = Math.round((annualSavings / result.total) * 1000) / 10
    }

    return {
      ...result,
      monthlySavings,
      annualSavings,
      totalPowerKw,
      co2TonsPerYear,
      paybackYears,
      roi,
    }
  }, [scale, panelCount, serviceType])

  return (
    <Section id="cotizador" dark>
      <div className="relative">
        <div className="absolute -inset-x-8 -inset-y-4 bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />
        <SectionHeader
          badge="Cotizador inteligente"
          title="Calcula tu proyecto solar en segundos"
          subtitle="Selecciona la escala de tu proyecto, ajusta la cantidad de paneles y descubre el costo, ahorro y retorno de inversión en tiempo real."
        />
      </div>

      <FadeIn>
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* --- Left: Controls --- */}
            <div className="space-y-6 lg:col-span-3">
              {/* Scale selector */}
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    <BarChart3 className="h-4 w-4 text-amber-400" />
                    Escala del proyecto
                  </h3>
                  <div className="flex gap-2">
                    {SCALES.map((s) => (
                      <ScaleTab
                        key={s.id}
                        scale={s}
                        isActive={scale === s.id}
                        onClick={handleScaleChange}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Panel count slider */}
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-5 sm:p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                      <Sun className="h-4 w-4 text-amber-400" />
                      Cantidad de paneles
                    </h3>
                    <span className="text-2xl font-black tabular-nums text-amber-400">
                      {formatNumber(panelCount)}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={scale}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      {/* Range slider */}
                      <input
                        type="range"
                        min={panelConfig.minPanels}
                        max={panelConfig.maxPanels}
                        step={scale === 'industrial' ? 10 : 1}
                        value={panelCount}
                        onChange={(e) => handlePanelCount(e.target.value)}
                        className="w-full h-2 rounded-full appearance-none cursor-pointer bg-white/10 accent-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-400 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-amber-400/30 [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-amber-400 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-lg"
                      />

                      {/* Min / Max labels */}
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{formatNumber(panelConfig.minPanels)}</span>
                        <span className="text-slate-600">{panelConfig.label} · {panelConfig.wattage}W c/u</span>
                        <span>{formatNumber(panelConfig.maxPanels)}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Service type selector */}
              <Card className="border-white/10 bg-white/5">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    <Zap className="h-4 w-4 text-amber-400" />
                    Tipo de servicio
                  </h3>
                  <div className="flex gap-2">
                    {SERVICE_TYPES.map((type) => (
                      <ServiceOption
                        key={type.id}
                        type={type}
                        isActive={serviceType === type.id}
                        onClick={setServiceType}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* --- Right: Results --- */}
            <div className="lg:col-span-2">
              <Card className="sticky top-24 border-white/10 bg-white/5">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
                    <Calculator className="h-4 w-4 text-amber-400" />
                    Resultados estimados
                  </h3>

                  {quote ? (
                    <motion.div
                      key={`${scale}-${panelCount}-${serviceType}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3 bg-gradient-to-b from-amber-400/[0.02] to-transparent rounded-xl p-4 -mx-1 -my-0.5"
                    >
                      {/* Total cost */}
                      <ResultRow
                        icon={DollarSign}
                        label="Costo total"
                        value={formatCurrency(quote.total)}
                        accent
                      />

                      {/* Monthly savings */}
                      <ResultRow
                        icon={TrendingUp}
                        label="Ahorro mensual est."
                        value={formatCurrency(quote.monthlySavings)}
                        accent
                      />

                      {/* Payback / ROI */}
                      {quote.paybackYears !== null ? (
                        <ResultRow
                          icon={BarChart3}
                          label="Retorno de inversión"
                          value={`${quote.paybackYears} años · ${quote.roi}%`}
                          accent
                        />
                      ) : (
                        <ResultRow
                          icon={BarChart3}
                          label="Retorno de inversión"
                          value="N/A (renta)"
                        />
                      )}

                      {/* Total power */}
                      <ResultRow
                        icon={Zap}
                        label="Potencia total"
                        value={`${formatNumber(quote.totalPowerKw)} kW`}
                      />

                      {/* CO₂ avoided */}
                      <ResultRow
                        icon={Leaf}
                        label="CO₂ evitado"
                        value={`${formatNumber(quote.co2TonsPerYear)} ton/año`}
                      />

                      {/* Monthly kWh */}
                      <ResultRow
                        icon={Sun}
                        label="Generación mensual"
                        value={`${formatNumber(quote.estimatedKwhPerMonth)} kWh`}
                      />

                      {/* Monthly payment (for rent/financing) */}
                      {(serviceType === 'rent' || serviceType === 'financing') && (
                        <ResultRow
                          icon={DollarSign}
                          label={serviceType === 'rent' ? 'Renta mensual' : 'Pago mensual'}
                          value={formatCurrency(quote.monthlyPayment)}
                        />
                      )}

                      {/* CTA */}
                      <div className="pt-4">
                        <Button
                          variant="default"
                          className="w-full bg-amber-400 text-slate-950 hover:bg-amber-300 h-12 text-base font-bold shadow-lg shadow-amber-400/20"
                        >
                          Solicitar cotización personalizada
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="text-sm text-slate-500">Ajusta los parámetros para ver los resultados.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
