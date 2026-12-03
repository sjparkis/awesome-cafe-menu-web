import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { MenuItem } from '@/lib/types'
import { useCategories } from '@/hooks/useCategories'
import { useMenu } from '@/hooks/useMenu'
import { CategoryTabs } from '@/components/menu/CategoryTabs'
import { MenuCard } from '@/components/menu/MenuCard'
import { MenuModal } from '@/components/menu/MenuModal'
import { CoverflowVanilla } from '@/components/menu/CoverflowVanilla'
import { CoverflowCustom } from '@/components/menu/CoverflowCustom'
import { MenuSlider } from '@/components/menu/MenuSlider'

type ViewMode = 'grid' | 'coverflow-vanilla' | 'coverflow-custom' | 'slideshow'

const VIEW_OPTIONS: { mode: ViewMode; label: string }[] = [
  { mode: 'grid', label: 'Grid' },
  { mode: 'coverflow-vanilla', label: 'Coverflow (JS)' },
  { mode: 'coverflow-custom', label: 'Coverflow (CSS)' },
  { mode: 'slideshow', label: '▶ Slideshow' },
]

export function Menu() {
  const { categories, loading: catLoading } = useCategories()
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const { items, loading: itemsLoading } = useMenu(activeCategoryId)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-terracotta mb-2">OUR MENU</p>
        <h1 className="text-5xl font-bold text-espresso">Menu</h1>
      </div>

      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${viewMode === 'coverflow-vanilla' ? 'mb-3' : 'mb-10'}`}>
        {!catLoading && (
          <CategoryTabs
            categories={categories}
            activeId={activeCategoryId}
            onChange={setActiveCategoryId}
          />
        )}

        <div className="flex gap-1 shrink-0 items-center">
          {VIEW_OPTIONS.map(({ mode, label }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              disabled={mode === 'slideshow' && items.length === 0}
              className={`px-3 py-1.5 text-xs font-medium tracking-wide border transition-colors disabled:opacity-30 ${
                viewMode === mode
                  ? 'bg-espresso text-cream border-espresso'
                  : mode === 'slideshow'
                    ? 'bg-cream text-terracotta border-terracotta hover:bg-terracotta hover:text-cream'
                    : 'bg-cream text-espresso border-espresso/20 hover:border-espresso'
              }`}
            >
              {label}
            </button>
          ))}
          <Link
            to="/slideshow"
            className="px-3 py-1.5 text-xs font-medium tracking-wide border transition-colors bg-cream text-terracotta border-terracotta hover:bg-terracotta hover:text-cream"
          >
            ▶ Slideshow 2
          </Link>
        </div>
      </div>

      {itemsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-espresso/5 animate-pulse aspect-[3/4]" />
          ))}
        </div>
      ) : (
        <>
          {viewMode === 'grid' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map(item => (
                <MenuCard key={item.id} item={item} onClick={setSelectedItem} />
              ))}
              {items.length === 0 && (
                <p className="text-espresso/40 col-span-full py-16 text-center">
                  No items in this category.
                </p>
              )}
            </div>
          )}

          {viewMode === 'coverflow-vanilla' && (
            <CoverflowVanilla items={items} onSelect={setSelectedItem} />
          )}

        </>
      )}

      <MenuModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      {viewMode === 'coverflow-custom' && (
        <CoverflowCustom items={items} onSelect={setSelectedItem} onClose={() => setViewMode('grid')} />
      )}

      {viewMode === 'slideshow' && (
        <MenuSlider items={items} onClose={() => setViewMode('grid')} />
      )}
    </div>
  )
}
