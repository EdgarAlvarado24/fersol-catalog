import { useState, useEffect } from 'react'
import { Pencil, Trash2, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const API = 'http://localhost:3001/api'
const headers = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('admin_token')}` })

const empty = { name: '', description: '', price: '', stock: '', category: 'panel', active: true }
const categories = ['panel', 'inverter', 'battery', 'accessory']

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API}/products`, { headers: headers() })
      .then(r => { if (!r.ok) throw new Error('Error al cargar productos'); return r.json() })
      .then(setProducts)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()
    const body = { ...form, price: Number(form.price), stock: Number(form.stock) }
    const method = editing ? 'PUT' : 'POST'
    const url = editing ? `${API}/products/${editing}` : `${API}/products`
    const res = await fetch(url, { method, headers: headers(), body: JSON.stringify(body) })
    if (!res.ok) return setError('Error al guardar')
    const saved = await res.json()
    setProducts(p => editing ? p.map(x => x.id === editing ? saved : x) : [...p, saved])
    setForm(empty)
    setEditing(null)
  }

  const handleDelete = async id => {
    const res = await fetch(`${API}/products/${id}`, { method: 'DELETE', headers: headers() })
    if (!res.ok) return setError('Error al eliminar')
    setProducts(p => p.filter(x => x.id !== id))
    if (editing === id) { setForm(empty); setEditing(null) }
  }

  const startEdit = p => { setForm({ ...p, price: p.price ?? '', stock: p.stock ?? '' }); setEditing(p.id) }

  if (loading) return <div className="text-slate-400">Cargando...</div>
  if (error) return <div className="text-red-400">{error}</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Productos</h1>

      <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="grid grid-cols-2 gap-3">
          <Input placeholder="Nombre" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          <Input placeholder="Precio" type="number" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required />
          <Input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} required />
          <select className="flex h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white focus:border-amber-400/50 focus:outline-none" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
            {categories.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
          </select>
        </div>
        <textarea className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none" rows={2} placeholder="Descripción" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="accent-amber-400" />
            Activo
          </label>
          <div className="ml-auto flex gap-2">
            {editing && <Button type="button" variant="ghost" size="sm" onClick={() => { setForm(empty); setEditing(null) }}>Cancelar</Button>}
            <Button type="submit" size="sm">{editing ? 'Actualizar' : 'Agregar producto'}</Button>
          </div>
        </div>
      </form>

      {products.length === 0 ? (
        <p className="text-slate-500">No hay productos aún</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-left text-slate-400">
                <th className="p-3 font-medium">Nombre</th>
                <th className="p-3 font-medium">Categoría</th>
                <th className="p-3 font-medium">Precio</th>
                <th className="p-3 font-medium">Stock</th>
                <th className="p-3 font-medium">Activo</th>
                <th className="p-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b border-white/5 text-white last:border-0 hover:bg-white/5">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3"><Badge variant="secondary">{p.category}</Badge></td>
                  <td className="p-3">${Number(p.price).toFixed(2)}</td>
                  <td className="p-3">{p.stock}</td>
                  <td className="p-3">{p.active ? <Badge variant="default">Sí</Badge> : <Badge variant="outline">No</Badge>}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => startEdit(p)} title="Editar"><Pencil size={14} /></Button>
                      <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300" onClick={() => handleDelete(p.id)} title="Eliminar"><Trash2 size={14} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}