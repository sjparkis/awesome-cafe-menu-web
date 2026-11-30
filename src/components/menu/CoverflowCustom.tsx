import { useState, useEffect, useRef } from 'react'
import type { MenuItem } from '@/lib/types'

interface CoverflowCustomProps {
  items: MenuItem[]
  onSelect: (item: MenuItem) => void
  onClose: () => void
}

export function CoverflowCustom({ items, onSelect, onClose }: CoverflowCustomProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (paused || items.length <= 1) return
    setProgress(0)
    progressRef.current = setInterval(() => {
      setProgress(p => p + 0.5)
    }, 25)
    intervalRef.current = setInterval(() => {
      setActiveIndex(i => (i + 1) % items.length)
      setProgress(0)
    }, 5000)
    return () => {
      clearInterval(intervalRef.current!)
      clearInterval(progressRef.current!)
    }
  }, [paused, items.length, activeIndex])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex])

  if (items.length === 0) return null

  const go = (dir: number) => {
    setActiveIndex(i => (i + dir + items.length) % items.length)
    setProgress(0)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-espresso">
      {/* 진행 바 */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/20 z-10">
        <div
          className="h-full bg-white transition-none"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {/* 카운터 */}
      <div className="absolute top-6 left-6 z-20 text-white/50 text-xs tracking-widest">
        {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>

      {/* 닫기 버튼 */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 text-white/70 hover:text-white text-sm tracking-widest"
      >
        CLOSE ✕
      </button>

      {/* 카드들 */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '1400px' }}
      >
        {items.map((item, index) => {
          const offset = index - activeIndex
          const absOffset = Math.abs(offset)
          if (absOffset > 2) return null

          const isActive = offset === 0
          const translateX = offset * 55
          const translateZ = isActive ? 0 : -300 - absOffset * 80
          const rotateY = offset === 0 ? 0 : offset > 0 ? 38 : -38
          const scale = isActive ? 1 : 0.78 - absOffset * 0.06
          const opacity = isActive ? 1 : 0.5 - absOffset * 0.1

          return (
            <div
              key={item.id}
              onClick={() => isActive ? onSelect(item) : go(offset > 0 ? 1 : -1)}
              className="absolute overflow-hidden shadow-2xl"
              style={{
                width: '45vw',
                height: '70vh',
                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: items.length - absOffset,
                transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                cursor: 'pointer',
              }}
            >
              {item.image_url ? (
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              ) : (
                <div className="w-full h-full bg-espresso/30 flex items-center justify-center">
                  <span className="text-cream/20 text-8xl font-light">{item.name[0]}</span>
                </div>
              )}

              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8">
                  <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-2">
                    탭하여 상세보기
                  </p>
                  <h2 className="text-white text-3xl font-light tracking-wide mb-2">
                    {item.name}
                  </h2>
                  {item.price !== null && (
                    <p className="text-white/80 text-xl font-light">
                      ₩{item.price.toLocaleString()}
                    </p>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 좌우 버튼 */}
      <button
        onClick={() => go(-1)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white text-3xl transition-colors"
      >
        ‹
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white text-3xl transition-colors"
      >
        ›
      </button>

      {/* 도트 + 일시정지 */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => { setActiveIndex(i); setProgress(0) }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/30'
            }`}
          />
        ))}
        <button
          onClick={() => setPaused(p => !p)}
          className="ml-4 text-white/40 hover:text-white text-xs tracking-widest"
        >
          {paused ? '▶' : '⏸'}
        </button>
      </div>
    </div>
  )
}
