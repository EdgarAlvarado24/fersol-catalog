import { useState, useEffect } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const API = 'http://localhost:3001/api'
const headers = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('admin_token')}` })

const empty = { email: '', name: '', password: '', role: 'user', active: true }

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API}/users`, { headers: headers() })
      .then(r => { if (!r.ok) throw new Error('Error al cargar usuarios'); return r.json() })
      .then(setUsers)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()
    const body = editing ? { email: form.email, name: form.name, role: form.role, active: form.active } : form
    const method = editing ? 'PUT' : 'POST'
    const url = editing ? `${API}/users/${editing}` : `${API}/users`
    const res = await fetch(url, { method, headers: headers(), body: JSON.stringify(body) })
    if (!res.ok) return setError('Error al guardar')
    const saved = await res.json()
    setUsers(u => editing ? u.map(x => x.id === editing ? saved : x) : [...u, saved])
    setForm(empty)
    setEditing(null)
  }

  const handleDelete = async id => {
    const res = await fetch(`${API}/users/${id}`, { method: 'DELETE', headers: headers() })
    if (!res.ok) return setError('Error al eliminar')
    setUsers(u => u.filter(x => x.id !== id))
    if (editing === id) { setForm(empty); setEditing(null) }
  }

  const startEdit = u => { setForm({ ...u, password: '' }); setEditing(u.id) }

  if (loading) return <div className="text-slate-400">Cargando...</div>
  if (error) return <div className="text-red-400">{error}</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Usuarios</h1>

      <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="grid grid-cols-2 gap-3">
          <Input placeholder="Email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          <Input placeholder="Nombre" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          {!editing && <Input placeholder="Contraseña" type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />}
          <select className="flex h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white focus:border-amber-400/50 focus:outline-none" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
            <option value="user" className="bg-slate-900">user</option>
            <option value="admin" className="bg-slate-900">admin</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="accent-amber-400" />
            Activo
          </label>
          <div className="ml-auto flex gap-2">
            {editing && <Button type="button" variant="ghost" size="sm" onClick={() => { setForm(empty); setEditing(null) }}>Cancelar</Button>}
            <Button type="submit" size="sm">{editing ? 'Actualizar' : 'Agregar usuario'}</Button>
          </div>
        </div>
      </form>

      {users.length === 0 ? (
        <p className="text-slate-500">No hay usuarios aún</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-left text-slate-400">
                <th className="p-3 font-medium">Email</th>
                <th className="p-3 font-medium">Nombre</th>
                <th className="p-3 font-medium">Rol</th>
                <th className="p-3 font-medium">Activo</th>
                <th className="p-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-white/5 text-white last:border-0 hover:bg-white/5">
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.name}</td>
                  <td className="p-3"><Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>{u.role}</Badge></td>
                  <td className="p-3">{u.active ? <Badge variant="default">Sí</Badge> : <Badge variant="outline">No</Badge>}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => startEdit(u)} title="Editar"><Pencil size={14} /></Button>
                      <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300" onClick={() => handleDelete(u.id)} title="Eliminar"><Trash2 size={14} /></Button>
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