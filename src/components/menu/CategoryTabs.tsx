import type { Category } from '@/lib/types'

interface CategoryTabsProps {
  categories: Category[]
  activeId: string | null
  onChange: (id: string | null) => void
}

export function CategoryTabs({ categories, activeId, onChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      <button
        onClick={() => onChange(null)}
        className={`px-5 py-2 text-sm font-medium tracking-wide transition-colors border ${
          activeId === null
            ? 'bg-espresso text-cream border-espresso'
            : 'bg-cream text-espresso border-espresso/30 hover:border-espresso'
        }`}
      >
        ALL
      </button>
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`px-5 py-2 text-sm font-medium tracking-wide transition-colors border ${
            activeId === cat.id
              ? 'bg-espresso text-cream border-espresso'
              : 'bg-cream text-espresso border-espresso/30 hover:border-espresso'
          }`}
        >
          {cat.name.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
