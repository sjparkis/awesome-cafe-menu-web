import { Link, NavLink } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/menu', label: 'MENU' },
  { to: '/about', label: 'ABOUT' },
  { to: '/gallery', label: 'GALLERY' },
  { to: '/visit', label: 'VISIT' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-espresso/10">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-light text-xl tracking-widest text-espresso">
          AWESOME
        </Link>
        <ul className="flex gap-8">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `text-sm tracking-widest transition-colors ${
                    isActive ? 'text-terracotta' : 'text-espresso hover:text-terracotta'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
