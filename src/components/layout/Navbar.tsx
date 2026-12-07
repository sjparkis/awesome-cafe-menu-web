import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const NAV_LINKS: { id: string; label: string; type: 'section' | 'page'; href?: string }[] = [
  { id: 'menu',    label: 'MENU',    type: 'section' },
  { id: 'about',   label: 'ABOUT',   type: 'section' },
  { id: 'gallery', label: 'GALLERY', type: 'section' },
  { id: 'story',   label: 'STORY',   type: 'page', href: '/story' },
  { id: 'visit',   label: 'VISIT',   type: 'section' },
  { id: 'notice',  label: 'NOTICE',  type: 'section' },
]

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const root = document.getElementById('scroll-root')
  if (root) {
    el.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isMainPage = location.pathname === '/'
  const menuRef = useRef<HTMLDivElement>(null)

  const handleNavClick = (link: typeof NAV_LINKS[number]) => {
    setMenuOpen(false)
    if (link.type === 'page') {
      navigate(link.href!)
      return
    }
    if (isMainPage) {
      scrollToSection(link.id)
    } else {
      navigate(`/#${link.id}`)
    }
  }

  const isActive = (link: typeof NAV_LINKS[number]) => {
    if (link.type === 'page') return location.pathname.startsWith('/story')
    return isMainPage && activeSection === link.id
  }

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  useEffect(() => {
    const ids = ['home', 'menu', 'about', 'flavorwheel', 'gallery', 'story', 'visit', 'notice']
    const root = document.getElementById('scroll-root')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      {
        root: root ?? null,
        rootMargin: root ? '0px -50% 0px 0px' : '-64px 0px -60% 0px',
        threshold: 0,
      }
    )

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-espresso/10" ref={menuRef}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => { setMenuOpen(false); isMainPage ? scrollToSection('home') : navigate('/') }}
          className="font-light text-xl tracking-widest text-espresso hover:text-terracotta transition-colors"
        >
          AWESOME
        </button>

        {/* 데스크탑 네비게이션 */}
        <ul className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map(link => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link)}
                className={`text-sm tracking-widest transition-colors ${
                  isActive(link) ? 'text-terracotta' : 'text-espresso hover:text-terracotta'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* 모바일 햄버거 버튼 */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-label="메뉴"
        >
          <span className={`block w-5 h-px bg-espresso transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-5 h-px bg-espresso transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-espresso transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* 모바일 드롭다운 */}
      {menuOpen && (
        <div className="md:hidden border-t border-espresso/10 bg-white/95 backdrop-blur-sm">
          <ul className="max-w-7xl mx-auto px-6 py-3">
            {NAV_LINKS.map(link => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link)}
                  className={`w-full text-left py-3 text-sm tracking-widest border-b border-espresso/5 last:border-0 transition-colors ${
                    isActive(link) ? 'text-terracotta' : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
