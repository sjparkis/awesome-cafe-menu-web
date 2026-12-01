import { useMemo, useRef, useState } from 'react'
import { FLAVOR_CATEGORIES } from '@/lib/flavorData'
import { FlavorSegment, polarToCartesian } from './FlavorSegment'

interface SegmentData {
  id: string
  label: string
  color: string
  fillOpacity: number
  r1: number
  r2: number
  startAngle: number
  endAngle: number
  showLabel: boolean
}

interface OuterLabel {
  id: string
  label: string
  color: string
  x: number
  y: number
  rotation: number
  anchor: 'start' | 'end' | 'middle'
}

interface FlavorWheelProps {
  highlightedIds?: string[]
  size?: number
}

export function FlavorWheel({ highlightedIds = [], size = 560 }: FlavorWheelProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const wheelR = size / 2
  const PAD = 110
  const svgW = size + PAD * 2
  const svgH = size + PAD * 2
  const cx = svgW / 2
  const cy = svgH / 2

  const R0 = wheelR * 0.14
  const R1 = wheelR * 0.40
  const R2 = wheelR * 0.68
  const R3 = wheelR * 0.90

  const { segments, outerLabels } = useMemo<{ segments: SegmentData[]; outerLabels: OuterLabel[] }>(() => {
    const segs: SegmentData[] = []
    const outer: OuterLabel[] = []
    const catAngle = 360 / FLAVOR_CATEGORIES.length

    FLAVOR_CATEGORIES.forEach((cat, catIndex) => {
      const catStart = catIndex * catAngle
      const catEnd = catStart + catAngle

      segs.push({
        id: cat.id, label: cat.label, color: cat.color, fillOpacity: 1,
        r1: R0, r2: R1, startAngle: catStart, endAngle: catEnd, showLabel: true,
      })

      const subAngle = catAngle / cat.subcategories.length
      cat.subcategories.forEach((sub, subIndex) => {
        const subStart = catStart + subIndex * subAngle
        const subEnd = subStart + subAngle

        segs.push({
          id: sub.id, label: sub.label, color: cat.color, fillOpacity: 0.72,
          r1: R1, r2: R2, startAngle: subStart, endAngle: subEnd,
          showLabel: (subEnd - subStart) >= 10,
        })

        const itemAngle = subAngle / sub.items.length
        sub.items.forEach((item, itemIndex) => {
          const itemStart = subStart + itemIndex * itemAngle
          const itemEnd = itemStart + itemAngle
          const midAngle = (itemStart + itemEnd) / 2

          segs.push({
            id: item.id, label: item.label, color: cat.color,
            fillOpacity: 0.48 + (itemIndex % 2) * 0.14,
            r1: R2, r2: R3, startAngle: itemStart, endAngle: itemEnd, showLabel: false,
          })

          const outerR = R3 + 18
          const { x, y } = polarToCartesian(cx, cy, outerR, midAngle)
          const rotation = midAngle > 180 ? midAngle + 90 : midAngle - 90
          const anchor: 'start' | 'end' | 'middle' = midAngle > 180 ? 'end' : 'start'
          outer.push({ id: item.id, label: item.label, color: cat.color, x, y, rotation, anchor })
        })
      })
    })

    return { segments: segs, outerLabels: outer }
  }, [R0, R1, R2, R3, cx, cy])

  const handleHover = (id: string | null, label: string | null) => {
    setHoveredLabel(id ? label : null)
  }

  const handleMouseEnter = () => svgRef.current?.pauseAnimations()
  const handleMouseLeave = () => {
    svgRef.current?.unpauseAnimations()
    setHoveredLabel(null)
  }

  return (
    <div className="relative inline-block" style={{ perspective: '900px' }}>
      <svg
        ref={svgRef}
        width={svgW}
        height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={e => setMousePos({ x: e.clientX, y: e.clientY })}
        style={{ overflow: 'visible' }}
        aria-label="Coffee Flavor Wheel"
      >
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`0 ${cx} ${cy}`}
            to={`360 ${cx} ${cy}`}
            dur="60s"
            repeatCount="indefinite"
          />

          {segments.map(seg => (
            <FlavorSegment
              key={seg.id}
              {...seg}
              cx={cx}
              cy={cy}
              isHighlighted={highlightedIds.includes(seg.id)}
              onHover={handleHover}
            />
          ))}

          {outerLabels.map(({ id, label, color, x, y, rotation, anchor }) => (
            <text
              key={`outer-${id}`}
              x={x}
              y={y}
              fontSize={12}
              fontWeight="600"
              fill={color}
              textAnchor={anchor}
              dominantBaseline="central"
              transform={`rotate(${rotation}, ${x}, ${y})`}
              style={{ pointerEvents: 'none', userSelect: 'none', letterSpacing: '0.02em' }}
            >
              {label}
            </text>
          ))}
        </g>

        <circle cx={cx} cy={cy} r={R0 - 1} fill="#FAF8F5" />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={Math.max(11, R0 * 0.55)}
          fontWeight="700"
          fill="#2C1A0E"
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          Coffee
        </text>
      </svg>

      {hoveredLabel && (
        <div
          className="fixed z-50 bg-espresso text-cream text-sm px-3 py-1.5 pointer-events-none whitespace-nowrap shadow-xl"
          style={{
            left: mousePos.x + 14,
            top: mousePos.y - 10,
            fontWeight: 500,
            letterSpacing: '0.05em',
          }}
        >
          {hoveredLabel}
        </div>
      )}
    </div>
  )
}
