import { useId, useMemo } from 'react'
import { FLAVOR_CATEGORIES } from '@/lib/flavorData'
import { FlavorSegment, polarToCartesian } from './FlavorSegment'

interface Props {
  highlightedIds: string[]
  primaryId?: string
  size?: number
  cornerMode?: boolean
  halfRightMode?: boolean
}

export function FlavorWheelSlice({
  highlightedIds,
  primaryId,
  size = 300,
  cornerMode = false,
  halfRightMode = false,
}: Props) {
  const uid = useId()
  const clipId = `wslice-${uid.replace(/:/g, '')}`

  const wheelR = 280
  const PAD = 110
  const svgW = wheelR * 2 + PAD * 2
  const svgH = wheelR * 2 + PAD * 2
  const cx = svgW / 2
  const cy = svgH / 2

  const R0 = wheelR * 0.14
  const R1 = wheelR * 0.40
  const R2 = wheelR * 0.68
  const R3 = wheelR * 0.90
  const catAngle = 360 / FLAVOR_CATEGORIES.length

  const { segments, outerLabels, viewBox, clipPath, svgDisplayW, svgDisplayH } = useMemo(() => {
    const segs: Array<{
      id: string; label: string; color: string; fillOpacity: number
      r1: number; r2: number; startAngle: number; endAngle: number; showLabel: boolean
    }> = []
    const outer: Array<{
      id: string; label: string; color: string
      x: number; y: number; rotation: number; anchor: 'start' | 'end' | 'middle'
    }> = []

    const focusIds = primaryId ? [primaryId] : highlightedIds
    let sumX = 0, sumY = 0, count = 0
    FLAVOR_CATEGORIES.forEach((cat, catIndex) => {
      const hit =
        focusIds.includes(cat.id) ||
        cat.subcategories.some(sub =>
          focusIds.includes(sub.id) ||
          sub.items.some(item => focusIds.includes(item.id))
        )
      if (hit) {
        const a = ((catIndex + 0.5) * catAngle * Math.PI) / 180
        sumX += Math.cos(a)
        sumY += Math.sin(a)
        count++
      }
    })
    let centerAngle = 0
    if (count > 0) {
      centerAngle = (Math.atan2(sumY, sumX) * 180) / Math.PI
      if (centerAngle < 0) centerAngle += 360
    }

    const offset = halfRightMode
      ? (270 - centerAngle + 360) % 360
      : cornerMode
        ? (315 - centerAngle + 360) % 360
        : 0

    const windowStart = halfRightMode ? 180 : cornerMode ? 270 : centerAngle - 45
    const windowEnd   = halfRightMode ? 360 : cornerMode ? 360 : centerAngle + 45

    FLAVOR_CATEGORIES.forEach((cat, catIndex) => {
      const catStart = catIndex * catAngle + offset
      const catEnd   = catStart + catAngle

      segs.push({
        id: cat.id, label: cat.label, color: cat.color, fillOpacity: 1,
        r1: R0, r2: R1, startAngle: catStart, endAngle: catEnd, showLabel: true,
      })

      const subAngle = catAngle / cat.subcategories.length
      cat.subcategories.forEach((sub, subIndex) => {
        const subStart = catStart + subIndex * subAngle
        const subEnd   = subStart + subAngle
        segs.push({
          id: sub.id, label: sub.label, color: cat.color, fillOpacity: 0.72,
          r1: R1, r2: R2, startAngle: subStart, endAngle: subEnd,
          showLabel: (subEnd - subStart) >= 10,
        })

        const itemAngle = subAngle / sub.items.length
        sub.items.forEach((item, itemIndex) => {
          const itemStart = subStart + itemIndex * itemAngle
          const itemEnd   = itemStart + itemAngle
          const rawMid    = (itemStart + itemEnd) / 2
          segs.push({
            id: item.id, label: item.label, color: cat.color,
            fillOpacity: 0.48 + (itemIndex % 2) * 0.14,
            r1: R2, r2: R3, startAngle: itemStart, endAngle: itemEnd, showLabel: false,
          })

          const norm = ((rawMid % 360) + 360) % 360
          if (halfRightMode) {
            if (norm > 190 && norm < 350) {
              const { x, y } = polarToCartesian(cx, cy, R3 + 18, rawMid)
              outer.push({ id: item.id, label: item.label, color: cat.color, x, y, rotation: norm + 90, anchor: 'end' })
            }
          } else if (!cornerMode) {
            const nS = ((windowStart % 360) + 360) % 360
            const nE = ((windowEnd   % 360) + 360) % 360
            const inWindow = nS <= nE ? norm >= nS && norm <= nE : norm >= nS || norm <= nE
            if (inWindow) {
              const { x, y } = polarToCartesian(cx, cy, R3 + 18, rawMid)
              const rotation = norm > 180 ? norm + 90 : norm - 90
              const anchor   = norm > 180 ? 'end' : 'start'
              outer.push({ id: item.id, label: item.label, color: cat.color, x, y, rotation, anchor })
            }
          }
        })
      })
    })

    let vb: string, cp: string, displayW: number, displayH: number

    if (halfRightMode) {
      const halfW = R3 + 100  // 수평: 레이블 공간 포함
      const halfH = R3 + 20   // 수직 패딩
      vb = `${(cx - halfW).toFixed(1)} ${(cy - halfH).toFixed(1)} ${halfW.toFixed(1)} ${(2 * halfH).toFixed(1)}`
      cp = `M ${cx} ${(cy - 600).toFixed(2)} L ${(cx - 600).toFixed(2)} ${(cy - 600).toFixed(2)} L ${(cx - 600).toFixed(2)} ${(cy + 600).toFixed(2)} L ${cx} ${(cy + 600).toFixed(2)} Z`
      displayW = Math.round(size * halfW / (2 * halfH))
      displayH = size
    } else if (cornerMode) {
      const side = R3 + 100
      vb = `${(cx - side).toFixed(1)} ${(cy - side).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`
      const sp = polarToCartesian(cx, cy, 600, 270)
      const ep = polarToCartesian(cx, cy, 600, 360)
      cp = `M ${cx} ${cy} L ${sp.x.toFixed(2)} ${sp.y.toFixed(2)} A 600 600 0 0 1 ${ep.x.toFixed(2)} ${ep.y.toFixed(2)} Z`
      displayW = size
      displayH = size
    } else {
      const outerR = R3 + 90
      const pts = [{ x: cx, y: cy } as { x: number; y: number }]
      for (let a = windowStart; a <= windowEnd; a += 1) pts.push(polarToCartesian(cx, cy, outerR, a))
      const xs = pts.map(p => p.x)
      const ys = pts.map(p => p.y)
      const bCX = (Math.min(...xs) + Math.max(...xs)) / 2
      const bCY = (Math.min(...ys) + Math.max(...ys)) / 2
      const side = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) + 60
      vb = `${(bCX - side / 2).toFixed(1)} ${(bCY - side / 2).toFixed(1)} ${side.toFixed(1)} ${side.toFixed(1)}`
      const sp = polarToCartesian(cx, cy, 600, windowStart)
      const ep = polarToCartesian(cx, cy, 600, windowEnd)
      cp = `M ${cx} ${cy} L ${sp.x.toFixed(2)} ${sp.y.toFixed(2)} A 600 600 0 0 1 ${ep.x.toFixed(2)} ${ep.y.toFixed(2)} Z`
      displayW = size
      displayH = size
    }

    return { segments: segs, outerLabels: outer, viewBox: vb, clipPath: cp, svgDisplayW: displayW, svgDisplayH: displayH }
  }, [highlightedIds, primaryId, cornerMode, halfRightMode, R0, R1, R2, R3, cx, cy, catAngle])

  const animClass = `${clipId}-g`
  const transformOrigin = halfRightMode ? '100% 50%' : cornerMode ? '100% 100%' : '50% 50%'

  return (
    <svg
      width={svgDisplayW}
      height={svgDisplayH}
      viewBox={viewBox}
      style={{ display: 'block', pointerEvents: 'none', flexShrink: 0 }}
      aria-label="Flavor Profile"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={clipPath} />
        </clipPath>
        <style>{`
          @keyframes ${clipId}-spin {
            from { transform: rotate(-40deg); opacity: 0.2; }
            to   { transform: rotate(0deg);  opacity: 1; }
          }
          .${animClass} {
            transform-box: view-box;
            transform-origin: ${transformOrigin};
            animation: ${clipId}-spin 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          }
        `}</style>
      </defs>

      <g className={animClass}>
        <g clipPath={`url(#${clipId})`}>
          {segments.map(seg => (
            <FlavorSegment
              key={seg.id}
              {...seg}
              cx={cx}
              cy={cy}
              isHighlighted={highlightedIds.includes(seg.id)}
              onHover={() => {}}
            />
          ))}
          <circle cx={cx} cy={cy} r={R0 - 1} fill="#FAF8F5" />
        </g>

        {outerLabels.map(({ id, label, color, x, y, rotation, anchor }) => (
          <text
            key={`outer-${id}`}
            x={x}
            y={y}
            fontSize={16}
            fontWeight="700"
            fill={color}
            textAnchor={anchor}
            dominantBaseline="central"
            transform={`rotate(${rotation}, ${x}, ${y})`}
            style={{ userSelect: 'none', letterSpacing: '0.03em' }}
          >
            {label}
          </text>
        ))}
      </g>
    </svg>
  )
}
