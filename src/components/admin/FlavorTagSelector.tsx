import { FLAVOR_CATEGORIES } from '@/lib/flavorData'

interface FlavorTagSelectorProps {
  selected: string[]
  onChange: (tags: string[]) => void
  max?: number
}

export function FlavorTagSelector({ selected, onChange, max = 5 }: FlavorTagSelectorProps) {
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter(t => t !== id))
    } else if (selected.length < max) {
      onChange([...selected, id])
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-espresso/50">Select up to {max} flavor tags</p>
      {FLAVOR_CATEGORIES.map(cat => (
        <div key={cat.id}>
          <p className="text-xs font-semibold tracking-wide text-espresso/60 mb-1.5">{cat.label}</p>
          <div className="flex flex-wrap gap-1.5">
            {cat.subcategories.flatMap(sub => sub.items).map(item => {
              const isSelected = selected.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggle(item.id)}
                  disabled={!isSelected && selected.length >= max}
                  className={`px-2.5 py-1 text-xs rounded-full transition-colors disabled:opacity-30 ${
                    isSelected
                      ? 'bg-terracotta text-cream'
                      : 'bg-espresso/5 text-espresso border border-espresso/20 hover:border-espresso/40'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
