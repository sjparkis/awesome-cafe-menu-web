import { useState, useCallback } from 'react'
import type { MenuItem } from '@/lib/types'
import { getFlavorLabel } from '@/lib/flavorData'

interface CoverflowCustomProps {
  items: MenuItem[]
  onSelect: (item: MenuItem) => void
}

function getTransform(index: number, activeIndex: number, total: number): React.CSSProperties {
  const offset = index - activeIndex
  const absOffset = Math.abs(offset)

  if (absOffset > 3) return { display: 'none' }

  const translateX = offset * 160
  const translateZ = absOffset === 0 ? 0 : -120 - absOffset * 20
  const rotateY = offset === 0 ? 0 : offset > 0 ? 45 : -45
  const scale = absOffset === 0 ? 1 : 0.85 - absOffset * 0.05
  const opacity = absOffset === 0 ? 1 : 1 - absOffset * 0.2
  const zIndex = total - absOffset

  return {
    position: 'absolute',
    left: '50%',
    top: 0,
    marginLeft: '-100px',
    width: '200px',
    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
    opacity,
    zIndex,
    transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    cursor: offset === 0 ? 'pointer' : 'pointer',
  }
}

export function CoverflowCustom({ items, onSelect }: CoverflowCustomProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const go = useCallback(
    (dir: number) => {
      setActiveIndex(i => Math.max(0, Math.min(items.length - 1, i + dir)))
    },
    [items.length]
  )

  const handleClick = (index: number) => {
    if (index === activeIndex) {
      onSelect(items[index])
    } else {
      setActiveIndex(index)
    }
  }

  if (items.length === 0) return null

  const active = items[activeIndex]

  return (
    <div className="select-none">
      <div
        className="relative overflow-hidden"
        style={{ perspective: '1200px', height: '300px' }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            style={getTransform(index, activeIndex, items.length)}
            onClick={() => handleClick(index)}
          >
            <div className="bg-white border border-espresso/10 overflow-hidden h-full shadow-md">
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full object-cover"
                  style={{ height: '180px' }}
                  draggable={false}
                />
              ) : (
                <div
                  className="w-full bg-espresso/5 flex items-center justify-center"
                  style={{ height: '180px' }}
                >
                  <span className="text-espresso/20 text-5xl font-bold">{item.name[0]}</span>
                </div>
              )}
              <div className="p-3">
                <p className="font-semibold text-espresso text-sm truncate">{item.name}</p>
                {item.price !== null && (
                  <p className="text-terracotta text-xs mt-0.5">₩{item.price.toLocaleString()}</p>
                )}
                {item.flavor_tags.length > 0 && (
                  <p className="text-espresso/40 text-xs mt-1 truncate">
                    {item.flavor_tags.slice(0, 2).map(t => getFlavorLabel(t) ?? t).join(' · ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-6 mt-4">
        <button
          onClick={() => go(-1)}
          disabled={activeIndex === 0}
          className="w-9 h-9 flex items-center justify-center border border-espresso/20 text-espresso hover:border-espresso disabled:opacity-30 transition-colors"
          aria-label="이전"
        >
          ←
        </button>

        <div className="text-center min-w-[160px]">
          <p className="font-semibold text-espresso">{active.name}</p>
          {active.price !== null && (
            <p className="text-terracotta text-sm">₩{active.price.toLocaleString()}</p>
          )}
          {active.flavor_tags.length > 0 && (
            <p className="text-espresso/50 text-xs mt-0.5">
              {active.flavor_tags.map(t => getFlavorLabel(t) ?? t).join(' · ')}
            </p>
          )}
        </div>

        <button
          onClick={() => go(1)}
          disabled={activeIndex === items.length - 1}
          className="w-9 h-9 flex items-center justify-center border border-espresso/20 text-espresso hover:border-espresso disabled:opacity-30 transition-colors"
          aria-label="다음"
        >
          →
        </button>
      </div>

      <div className="flex justify-center gap-1.5 mt-3">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === activeIndex ? 'bg-terracotta' : 'bg-espresso/20'
            }`}
            aria-label={`${i + 1}번째 아이템`}
          />
        ))}
      </div>

      <p className="text-center text-espresso/30 text-xs mt-2">
        클릭으로 이동 · 가운데 아이템 클릭으로 상세보기
      </p>
    </div>
  )
}
