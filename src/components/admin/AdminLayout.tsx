import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/menu', label: 'Menu' },
  { to: '/admin/gallery', label: 'Gallery' },
  { to: '/admin/settings', label: 'Settings' },
]

export function AdminLayout() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen flex bg-cream">
      <aside className="w-56 bg-espresso text-cream flex flex-col shrink-0">
        <div className="px-6 py-5 border-b border-cream/10">
          <span className="font-bold tracking-widest text-sm">AWESOME</span>
          <p className="text-cream/40 text-xs mt-0.5">Admin Panel</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `block px-4 py-2.5 text-sm rounded transition-colors ${
                  isActive ? 'bg-cream/15 text-cream' : 'text-cream/60 hover:text-cream hover:bg-cream/10'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-cream/10">
          <button
            onClick={handleSignOut}
            className="w-full text-left text-cream/50 hover:text-cream text-sm px-4 py-2 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
