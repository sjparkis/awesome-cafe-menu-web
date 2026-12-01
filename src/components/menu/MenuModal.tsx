import type { MenuItem } from '@/lib/types'
import { getFlavorLabel, FLAVOR_CATEGORIES } from '@/lib/flavorData'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { FlavorWheelSlice } from '@/components/flavor/FlavorWheelSlice'

interface MenuModalProps {
  item: MenuItem | null
  onClose: () => void
}

function getPrimaryTag(tags: string[]): string | null {
  if (tags.length === 0) return null
  let best: { tag: string; count: number } = { tag: tags[0], count: 0 }
  for (const cat of FLAVOR_CATEGORIES) {
    const matched = tags.filter(
      t =>
        t === cat.id ||
        cat.subcategories.some(sub => t === sub.id || sub.items.some(item => t === item.id))
    )
    if (matched.length > best.count) best = { tag: matched[0], count: matched.length }
  }
  return best.tag
}

export function MenuModal({ item, onClose }: MenuModalProps) {
  const tags = item?.flavor_tags ?? []
  const primaryTag = getPrimaryTag(tags)
  const hasFlavor = primaryTag !== null

  return (
    <Modal isOpen={item !== null} onClose={onClose} wide={hasFlavor}>
      {item && (
        <div className="flex flex-col md:flex-row" style={{ height: 520 }}>
          {/* 왼쪽: 이미지 - absolute로 항상 고정 크롭 */}
          <div className="md:w-5/12 shrink-0 relative overflow-hidden">
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 bg-espresso/5 flex items-center justify-center">
                <span className="text-espresso/20 text-6xl font-bold">{item.name[0]}</span>
              </div>
            )}
          </div>

          {/* 오른쪽: 텍스트 + 휠 */}
          <div className="flex-1 flex flex-row relative">
            {/* 닫기 버튼 */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-espresso/40 hover:text-espresso text-2xl leading-none z-20"
              aria-label="닫기"
            >
              ×
            </button>

            {/* 텍스트 */}
            <div className="flex-1 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-espresso leading-tight pr-8">
                {item.name}
              </h2>
              {item.price !== null && (
                <p className="text-terracotta font-semibold text-xl mt-1.5">
                  ₩{item.price.toLocaleString()}
                </p>
              )}

              {item.description && (
                <p className="text-espresso/70 mt-4 leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>
              )}

              {tags.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold tracking-widest text-espresso/50 mb-2">
                    FLAVOR NOTES
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map(tag => (
                      <Badge key={tag} label={getFlavorLabel(tag) ?? tag} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 휠 열: 1/2 반원 우측 */}
            {hasFlavor && primaryTag && (
              <div className="relative overflow-hidden shrink-0 self-stretch" style={{ width: 310 }}>
                <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', lineHeight: 0 }}>
                  <FlavorWheelSlice
                    highlightedIds={tags}
                    primaryId={primaryTag}
                    size={480}
                    halfRightMode
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}
