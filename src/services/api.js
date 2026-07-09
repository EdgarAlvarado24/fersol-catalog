const N8N_BASE = import.meta.env.VITE_N8N_URL || 'http://localhost:5678';

async function webhook(path, options = {}) {
  const url = `${N8N_BASE}/webhook/${path}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`n8n error: ${res.status}`);
  return res.json();
}

export async function getProducts() {
  return webhook('catalogo/productos');
}

export async function getProductById(id) {
  return webhook(`catalogo/productos/${id}`);
}

export async function createQuote(items, cliente) {
  return webhook('cotizador/crear', {
    method: 'POST',
    body: JSON.stringify({ items, cliente }),
  });
}

export async function getQuote(id) {
  return webhook(`cotizador/${id}`);
}

export function getWhatsAppLink(message) {
  const text = encodeURIComponent(message || 'Hola, vi el catálogo Fersol y quiero más información.');
  return `https://wa.me/?text=${text}`;
}

export async function sendToWhatsApp(data) {
  return webhook('whatsapp/enviar', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
