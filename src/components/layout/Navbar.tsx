import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { id: 'menu', label: 'MENU' },
  { id: 'about', label: 'ABOUT' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'visit', label: 'VISIT' },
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

  useEffect(() => {
    const ids = ['home', 'menu', 'about', 'flavorwheel', 'gallery', 'visit']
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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-espresso/10">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollToSection('home')}
          className="font-light text-xl tracking-widest text-espresso hover:text-terracotta transition-colors"
        >
          AWESOME
        </button>
        <ul className="flex gap-8">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollToSection(id)}
                className={`text-sm tracking-widest transition-colors ${
                  activeSection === id ? 'text-terracotta' : 'text-espresso hover:text-terracotta'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
