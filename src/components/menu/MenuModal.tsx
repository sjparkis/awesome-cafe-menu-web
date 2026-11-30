import type { MenuItem } from '@/lib/types'
import { getFlavorLabel } from '@/lib/flavorData'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { FlavorWheel } from '@/components/flavor/FlavorWheel'

interface MenuModalProps {
  item: MenuItem | null
  onClose: () => void
}

export function MenuModal({ item, onClose }: MenuModalProps) {
  return (
    <Modal isOpen={item !== null} onClose={onClose}>
      {item && (
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full aspect-square object-cover"
                />
              ) : (
                <div className="w-full aspect-square bg-espresso/5 flex items-center justify-center">
                  <span className="text-espresso/20 text-6xl font-bold">{item.name[0]}</span>
                </div>
              )}
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-3xl font-bold text-espresso leading-tight">{item.name}</h2>
                <button
                  onClick={onClose}
                  className="text-espresso/40 hover:text-espresso text-2xl leading-none shrink-0"
                  aria-label="닫기"
                >
                  ×
                </button>
              </div>
              {item.price !== null && (
                <p className="text-terracotta font-semibold text-xl mt-2">
                  ₩{item.price.toLocaleString()}
                </p>
              )}
              {item.description && (
                <p className="text-espresso/70 mt-4 leading-relaxed">{item.description}</p>
              )}
              {item.flavor_tags.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-2">
                    FLAVOR NOTES
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.flavor_tags.map(tag => (
                      <Badge key={tag} label={getFlavorLabel(tag) ?? tag} />
                    ))}
                  </div>
                </div>
              )}
              {item.flavor_tags.length > 0 && (
                <div className="mt-6 flex justify-center">
                  <FlavorWheel highlightedIds={item.flavor_tags} size={240} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
