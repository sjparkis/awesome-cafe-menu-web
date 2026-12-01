import type { MenuItem } from '@/lib/types'
import { getFlavorLabel } from '@/lib/flavorData'
import { Badge } from '@/components/ui/Badge'

interface MenuCardProps {
  item: MenuItem
  onClick: (item: MenuItem) => void
}

export function MenuCard({ item, onClick }: MenuCardProps) {
  return (
    <button
      onClick={() => onClick(item)}
      className="group text-left bg-white border border-espresso/10 hover:border-espresso/30 transition-all duration-200 overflow-hidden w-full flex flex-col"
    >
      <div className="aspect-[4/3] bg-espresso/5 overflow-hidden shrink-0">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="block w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-espresso/20 text-4xl font-bold tracking-widest">
              {item.name[0]}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-espresso text-lg leading-tight">{item.name}</h3>
          {item.price !== null && (
            <span className="text-terracotta font-medium shrink-0">
              ₩{item.price.toLocaleString()}
            </span>
          )}
        </div>
        {item.description && (
          <p className="text-espresso/60 text-sm mt-1 line-clamp-2">{item.description}</p>
        )}
        {item.flavor_tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {item.flavor_tags.slice(0, 3).map(tag => (
              <Badge key={tag} label={getFlavorLabel(tag) ?? tag} />
            ))}
          </div>
        )}
      </div>
    </button>
  )
}
