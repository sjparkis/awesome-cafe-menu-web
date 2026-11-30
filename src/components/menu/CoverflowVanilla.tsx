import { useEffect, useRef } from 'react'
import * as coverflow from 'coverflow'
import type { MenuItem } from '@/lib/types'
import { getFlavorLabel } from '@/lib/flavorData'

interface CoverflowVanillaProps {
  items: MenuItem[]
  onSelect: (item: MenuItem) => void
}

export function CoverflowVanilla({ items, onSelect }: CoverflowVanillaProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const initializedRef = useRef(false)

  useEffect(() => {
    if (!containerRef.current || items.length === 0 || initializedRef.current) return

    initializedRef.current = true
    coverflow.initialize(containerRef.current, {
      angle: -45,
      dist: -120,
      shift: 20,
      onActiveClick: (index) => {
        onSelect(items[index])
      },
    })

    return () => {
      coverflow.unmount()
      initializedRef.current = false
    }
  }, [items, onSelect])

  if (items.length === 0) return null

  return (
    <div className="overflow-hidden py-8" style={{ perspective: '1200px' }}>
      <div
        ref={containerRef}
        className="relative"
        style={{ height: '320px' }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            id={item.id}
            style={{ width: '200px', height: '280px', display: 'inline-block', cursor: 'pointer' }}
            className="bg-white border border-espresso/10 overflow-hidden"
          >
            {item.image_url ? (
              <img
                src={item.image_url}
                alt={item.name}
                style={{ width: '100%', height: '180px', objectFit: 'cover', pointerEvents: 'none' }}
              />
            ) : (
              <div
                style={{ width: '100%', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                className="bg-espresso/5"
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
        ))}
      </div>
      <p className="text-center text-espresso/30 text-xs mt-2">
        드래그 · 스크롤 · 키보드 ← → 로 탐색 · 클릭으로 선택
      </p>
    </div>
  )
}
