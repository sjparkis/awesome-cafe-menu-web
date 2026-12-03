import { useEffect, useRef, useState } from 'react'
import type { MenuItem } from '@/lib/types'

type AnimBase = 'fade' | 'slide-horizontal' | 'slide-vertical'
type AnimType = AnimBase | 'mixed'

interface Props {
  items: MenuItem[]
  onClose: () => void
  textTransition: AnimType
  bgTransition: AnimType
  textDuration: number
  bgDuration: number
}

const TEXT_KEYFRAME: Record<AnimBase, string> = {
  'fade':             'ms-fade',
  'slide-horizontal': 'ms-slide-h',
  'slide-vertical':   'ms-slide-v',
}

const BG_KEYFRAME: Record<AnimBase, string> = {
  'fade':             'ms-bg-fade',
  'slide-horizontal': 'ms-bg-slide-h',
  'slide-vertical':   'ms-bg-slide-v',
}

const BASES: AnimBase[] = ['fade', 'slide-horizontal', 'slide-vertical']

function resolve(type: AnimType): AnimBase {
  return type === 'mixed' ? BASES[Math.floor(Math.random() * 3)] : type
}

function SlideContent({ item }: { item: MenuItem }) {
  return (
    <>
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
    </>
  )
}

const SMOOTH = 'cubic-bezier(0.4, 0, 0.2, 1)'

export function MenuSlider2({ items, onClose, textTransition, bgTransition, textDuration, bgDuration }: Props) {
  const [currIdx, setCurrIdx]   = useState(0)
  const [prevIdx, setPrevIdx]   = useState<number | null>(null)
  const [paused, setPaused]     = useState(false)
  const [progress, setProgress] = useState(0)
  const [enterKey, setEnterKey] = useState(0)
  const [textAnim, setTextAnim] = useState<AnimBase>('fade')
  const [bgAnim, setBgAnim]     = useState<AnimBase>('fade')

  const intervalRef   = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressRef   = useRef<ReturnType<typeof setInterval> | null>(null)
  const clearPrevRef  = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onCloseRef    = useRef(onClose)
  onCloseRef.current  = onClose
  const currIdxRef    = useRef(currIdx)
  currIdxRef.current  = currIdx

  const textTransRef   = useRef(textTransition)
  textTransRef.current = textTransition
  const bgTransRef     = useRef(bgTransition)
  bgTransRef.current   = bgTransition
  const textDurRef     = useRef(textDuration)
  textDurRef.current   = textDuration
  const bgDurRef       = useRef(bgDuration)
  bgDurRef.current     = bgDuration

  const doTransition = (fromIdx: number, toIdx: number) => {
    if (clearPrevRef.current) clearTimeout(clearPrevRef.current)
    setTextAnim(resolve(textTransRef.current))
    setBgAnim(resolve(bgTransRef.current))
    setPrevIdx(fromIdx)
    setCurrIdx(toIdx)
    setEnterKey(k => k + 1)
    setProgress(0)
    clearPrevRef.current = setTimeout(
      () => setPrevIdx(null),
      Math.max(textDurRef.current, bgDurRef.current) + 80
    )
  }

  const goTo = (newIdx: number) => {
    const target = ((newIdx % items.length) + items.length) % items.length
    if (target === currIdxRef.current) return
    doTransition(currIdxRef.current, target)
  }

  const next = () => goTo(currIdxRef.current + 1)
  const prev = () => goTo(currIdxRef.current - 1)

  useEffect(() => {
    if (paused) return
    progressRef.current = setInterval(() => {
      setProgress(p => (p >= 100 ? p : p + 0.5))
    }, 25)
    intervalRef.current = setInterval(() => {
      const from = currIdxRef.current
      const to   = (from + 1) % items.length
      doTransition(from, to)
    }, 5000)
    return () => {
      clearInterval(intervalRef.current!)
      clearInterval(progressRef.current!)
    }
  }, [paused, items.length])

  useEffect(() => {
    return () => {
      if (clearPrevRef.current) clearTimeout(clearPrevRef.current)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')     onCloseRef.current()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft')  prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (items.length === 0) return null

  const currItem = items[currIdx]
  const prevItem = prevIdx !== null ? items[prevIdx] : null

  const enterTextStyle: React.CSSProperties = enterKey > 0
    ? { animation: `${TEXT_KEYFRAME[textAnim]} ${textDuration}ms ${SMOOTH} both` }
    : {}
  const enterBgStyle: React.CSSProperties = enterKey > 0
    ? { animation: `${BG_KEYFRAME[bgAnim]} ${bgDuration}ms ${SMOOTH} both` }
    : {}
  const exitTextStyle: React.CSSProperties =
    { animation: `ms-out ${textDuration}ms ${SMOOTH} forwards` }
  const exitBgStyle: React.CSSProperties =
    { animation: `ms-out ${bgDuration}ms ${SMOOTH} forwards` }

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col overflow-hidden">

      {/* 이전 배경 — fade-out */}
      {prevItem?.image_url && (
        <div
          key={`bg-out-${enterKey}`}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${prevItem.image_url})`, zIndex: 1, ...exitBgStyle }}
        />
      )}

      {/* 현재 배경 — 위 레이어, 애니메이션으로 진입 */}
      {currItem.image_url && (
        <div
          key={`bg-${enterKey}`}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currItem.image_url})`, zIndex: 2, ...enterBgStyle }}
        />
      )}

      <div className="absolute inset-0 bg-black/55" style={{ zIndex: 3 }} />

      {/* 진행 바 */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/20" style={{ zIndex: 10 }}>
        <div className="h-full bg-white" style={{ width: `${Math.min(progress, 100)}%` }} />
      </div>

      {/* 닫기 */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/70 hover:text-white text-sm tracking-widest"
        style={{ zIndex: 20 }}
      >
        CLOSE ✕
      </button>

      {/* 카운터 */}
      <div className="absolute top-6 left-6 text-white/50 text-xs tracking-widest" style={{ zIndex: 20 }}>
        {String(currIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>

      {/* 콘텐츠 영역 */}
      <div className="relative flex-1 flex items-end pb-20 px-10 max-w-5xl mx-auto w-full" style={{ zIndex: 10 }}>

        {/* 이전 텍스트 — fade-out */}
        {prevItem && (
          <div
            key={`text-out-${enterKey}`}
            className="absolute bottom-20 left-10 right-10 max-w-5xl pointer-events-none"
            style={exitTextStyle}
          >
            <SlideContent item={prevItem} />
          </div>
        )}

        {/* 현재 텍스트 — 애니메이션으로 진입 */}
        <div key={`text-in-${enterKey}`} style={enterTextStyle}>
          <SlideContent item={currItem} />
        </div>
      </div>

      {/* 좌우 버튼 */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl w-12 h-12 flex items-center justify-center"
        style={{ zIndex: 20 }}
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-3xl w-12 h-12 flex items-center justify-center"
        style={{ zIndex: 20 }}
      >
        ›
      </button>

      {/* 도트 + 일시정지 */}
      <div className="relative flex items-center justify-center gap-3 pb-8" style={{ zIndex: 10 }}>
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              i === currIdx ? 'bg-white w-6' : 'bg-white/30'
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
