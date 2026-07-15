// Validación de formularios - Fersol Solar Platform

export function validateEmail(email) {
  if (!email || !email.trim()) return 'El correo es requerido'
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email.trim()) ? null : 'Correo electrónico inválido'
}

export function validatePhone(phone) {
  if (!phone || !phone.trim()) return 'El teléfono es requerido'
  const cleaned = phone.replace(/[\s\-()+]/g, '')
  return /^\d{7,15}$/.test(cleaned) ? null : 'Teléfono inválido (7-15 dígitos)'
}

export function validateRequired(value, fieldName = 'Este campo') {
  if (!value || !value.toString().trim()) return `${fieldName} es requerido`
  return null
}

export function validateNumeric(value, fieldName = 'Valor') {
  if (!value || !value.toString().trim()) return `${fieldName} es requerido`
  const num = parseFloat(value.toString().replace(/[^0-9.]/g, ''))
  if (isNaN(num) || num <= 0) return `${fieldName} debe ser un número positivo`
  return null
}

export function sanitizeString(str) {
  if (!str) return ''
  return str
    .replace(/[<>]/g, '')
    .replace(/['"]/g, '')
    .trim()
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-VE', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatNumber(num) {
  return new Intl.NumberFormat('es-VE').format(num)
}
