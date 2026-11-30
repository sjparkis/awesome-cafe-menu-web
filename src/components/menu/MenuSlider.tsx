import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '@/lib/types'

interface MenuSliderProps {
  items: MenuItem[]
  onClose: () => void
}

export function MenuSlider({ items, onClose }: MenuSliderProps) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = (index: number) => {
    setCurrent((index + items.length) % items.length)
    setProgress(0)
  }

  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  useEffect(() => {
    if (paused) return
    progressRef.current = setInterval(() => {
      setProgress(p => p + 0.5)
    }, 25)
    intervalRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % items.length)
      setProgress(0)
    }, 5000)
    return () => {
      clearInterval(intervalRef.current!)
      clearInterval(progressRef.current!)
    }
  }, [paused, items.length, current])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current])

  if (items.length === 0) return null
  const item = items[current]

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* 배경 이미지 */}
      {item.image_url && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${item.image_url})` }}
        />
      )}
      <div className="absolute inset-0 bg-black/55" />

      {/* 진행 바 */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/20 z-10">
        <div
          className="h-full bg-white transition-none"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {/* 닫기 버튼 */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 text-white/70 hover:text-white text-sm tracking-widest"
      >
        CLOSE ✕
      </button>

      {/* 슬라이드 카운터 */}
      <div className="absolute top-6 left-6 z-20 text-white/50 text-xs tracking-widest">
        {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 flex-1 flex items-end pb-20 px-10 max-w-5xl mx-auto w-full">
        <div
          key={item.id}
          className="animate-fade-in"
        >
          <p className="text-white/50 text-xs tracking-[0.3em] uppercase mb-4">
            {item.category_id}
          </p>
          <h2 className="text-white text-[8vw] leading-none font-light tracking-wide mb-6">
            {item.name}
          </h2>
          {item.description && (
            <p className="text-white/70 text-lg font-light max-w-lg leading-relaxed mb-6">
              {item.description}
            </p>
          )}
          <p className="text-white text-2xl font-light tracking-widest">
            ₩{item.price?.toLocaleString()}
          </p>
        </div>
      </div>

      {/* 좌우 버튼 */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white text-3xl w-12 h-12 flex items-center justify-center"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white text-3xl w-12 h-12 flex items-center justify-center"
      >
        ›
      </button>

      {/* 하단 도트 + 일시정지 */}
      <div className="relative z-10 flex items-center justify-center gap-3 pb-8">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              i === current ? 'bg-white w-6' : 'bg-white/30'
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
