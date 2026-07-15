// Configuración base para cotización de paneles solares
// Precios y especificaciones referenciales (USD)

export const PANEL_TYPES = {
  residential: {
    id: 'residential',
    label: 'Panel Residencial',
    desc: 'Para casas y pequeños negocios',
    minPanels: 1,
    maxPanels: 50,
    pricePerPanel: 450,
    wattage: 450, // watts por panel
    setupCost: 800,
    icon: 'Home',
  },
  commercial: {
    id: 'commercial',
    label: 'Panel Comercial',
    desc: 'Para empresas y medianos proyectos',
    minPanels: 10,
    maxPanels: 500,
    pricePerPanel: 380,
    wattage: 550,
    setupCost: 2500,
    icon: 'Building2',
  },
  industrial: {
    id: 'industrial',
    label: 'Panel Industrial',
    desc: 'Para granjas solares y grandes instalaciones',
    minPanels: 100,
    maxPanels: 10000,
    pricePerPanel: 320,
    wattage: 650,
    setupCost: 10000,
    icon: 'Factory',
  },
}

export const SERVICE_TYPES = [
  { id: 'purchase', label: 'Compra directa', desc: 'Adquiere los paneles' },
  { id: 'rent', label: 'Renta mensual', desc: 'Renta con opción a compra' },
  { id: 'financing', label: 'Financiamiento', desc: 'Hasta 60 meses' },
]

export const RENTAL_MULTIPLIER = 0.025 // 2.5% del valor por mes
export const FINANCING_INTEREST = 0.089 // 8.9% anual

export function calculateQuote({ panelType, panelCount, serviceType, months = 60 }) {
  const config = PANEL_TYPES[panelType]
  if (!config) return null

  const subtotal = config.pricePerPanel * panelCount
  const totalWattage = config.wattage * panelCount

  let total, monthlyPayment, breakdown

  switch (serviceType) {
    case 'purchase':
      total = subtotal + config.setupCost
      monthlyPayment = 0
      breakdown = [
        { label: 'Paneles', amount: subtotal },
        { label: 'Instalación', amount: config.setupCost },
        { label: 'Total', amount: total, highlight: true },
      ]
      break

    case 'rent':
      monthlyPayment = Math.round(subtotal * RENTAL_MULTIPLIER * 100) / 100
      total = monthlyPayment
      breakdown = [
        { label: 'Valor paneles', amount: subtotal },
        { label: 'Renta mensual (2.5%)', amount: monthlyPayment },
        { label: 'Incluye instalación', amount: 0, note: 'Sin costo adicional' },
      ]
      break

    case 'financing':
      const annualRate = FINANCING_INTEREST
      const monthlyRate = annualRate / 12
      const financedAmount = subtotal + config.setupCost
      monthlyPayment = Math.round(
        (financedAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1) * 100
      ) / 100
      total = monthlyPayment * months
      breakdown = [
        { label: 'Monto financiado', amount: financedAmount },
        { label: 'Pago mensual', amount: monthlyPayment },
        { label: 'Plazo', amount: months, note: 'meses' },
        { label: 'Pago total', amount: total, highlight: true },
      ]
      break

    default:
      return null
  }

  return {
    panelType: config.label,
    panelCount,
    totalWattage,
    wattagePerPanel: config.wattage,
    serviceType,
    monthlyPayment,
    total: Math.round(total * 100) / 100,
    breakdown,
    estimatedKwhPerMonth: Math.round(totalWattage * 4.5 * 30 / 1000), // 4.5 horas sol pico
    co2SavingsKgPerYear: Math.round(totalWattage * 4.5 * 365 * 0.4 / 1000), // 0.4 kg CO2/kWh
  }
}
