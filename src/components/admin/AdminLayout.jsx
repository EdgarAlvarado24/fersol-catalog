import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, UsersIcon } from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'
import { Button } from '@/components/ui/button'

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Productos', icon: Package },
  { to: '/admin/users', label: 'Usuarios', icon: UsersIcon },
]

export default function AdminLayout() {
  const { user, logout } = useAdminAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <aside className="flex w-60 flex-col border-r border-white/10 bg-slate-900/50 p-4">
        <div className="mb-8 text-xl font-bold text-amber-400">Fersol Solar</div>
        <nav className="flex flex-1 flex-col gap-1">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-amber-400/10 text-amber-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`
              }
            >
              <l.icon size={18} />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 pt-4 text-xs text-slate-500">{user?.email}</div>
        <Button variant="ghost" size="sm" className="mt-2 w-full justify-start text-red-400 hover:text-red-300" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}