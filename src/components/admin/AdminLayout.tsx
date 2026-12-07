import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/menu', label: 'Menu' },
  { to: '/admin/gallery', label: 'Gallery' },
  { to: '/admin/notice', label: 'Notice' },
  { to: '/admin/videos', label: 'Videos' },
  { to: '/admin/certifications', label: 'Certifications' },
  { to: '/admin/story', label: 'Story' },
  { to: '/admin/settings', label: 'Settings' },
]

export function AdminLayout() {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* 모바일 상단 바 */}
      <div className="md:hidden flex items-center justify-between bg-espresso text-cream px-4 py-3 sticky top-0 z-30">
        <span className="font-bold tracking-widest text-sm">AWESOME Admin</span>
        <button onClick={() => setOpen(o => !o)} className="text-cream/70 hover:text-cream p-1">
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current mb-1" />
          <span className="block w-5 h-0.5 bg-current" />
        </button>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {open && (
        <div className="md:hidden bg-espresso text-cream px-3 pb-3 space-y-1 z-20">
          {NAV.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 text-sm rounded transition-colors ${
                  isActive ? 'bg-cream/15 text-cream' : 'text-cream/60'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={handleSignOut}
            className="block w-full text-left text-cream/50 text-sm px-4 py-2.5"
          >
            Sign Out
          </button>
        </div>
      )}

      <div className="flex min-h-[calc(100vh-48px)] md:min-h-screen">
        {/* 데스크탑 사이드바 */}
        <aside className="hidden md:flex w-56 bg-espresso text-cream flex-col shrink-0">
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
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
