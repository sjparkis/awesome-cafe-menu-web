import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useActiveBanner } from '@/hooks/useNotices'

const COLOR_MAP: Record<string, { bg: string; text: string; badge: string }> = {
  espresso: { bg: 'bg-espresso', text: 'text-cream', badge: 'bg-terracotta text-white' },
  terracotta: { bg: 'bg-terracotta', text: 'text-white', badge: 'bg-white/25 text-white' },
  cream: { bg: 'bg-cream border-b border-espresso/10', text: 'text-espresso', badge: 'bg-espresso text-cream' },
}

export function NoticeBanner() {
  const { banner } = useActiveBanner()
  const [dismissed, setDismissed] = useState(false)

  if (!banner || dismissed) return null

  const colors = COLOR_MAP[banner.banner_color] ?? COLOR_MAP.espresso

  return (
    <div className={`${colors.bg} ${colors.text} px-4 py-2.5 flex items-center justify-between gap-4`}>
      <Link
        to="/#notice"
        className="flex items-center gap-3 text-xs tracking-wide min-w-0 hover:opacity-80 transition-opacity"
      >
        <span className={`${colors.badge} px-2 py-0.5 text-[10px] font-bold tracking-widest shrink-0`}>
          {banner.category}
        </span>
        <span className="truncate">{banner.title}</span>
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="shrink-0 opacity-40 hover:opacity-100 transition-opacity text-sm leading-none"
        aria-label="닫기"
      >
        ✕
      </button>
    </div>
  )
}
