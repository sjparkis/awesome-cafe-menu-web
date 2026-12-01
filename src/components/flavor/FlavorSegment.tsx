import { useState } from 'react'

interface FlavorSegmentProps {
  id: string
  label: string
  color: string
  fillOpacity: number
  cx: number
  cy: number
  r1: number
  r2: number
  startAngle: number
  endAngle: number
  isHighlighted: boolean
  showLabel: boolean
  onHover: (id: string | null, label: string | null) => void
}

export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

export function describeArc(
  cx: number,
  cy: number,
  r1: number,
  r2: number,
  startAngle: number,
  endAngle: number
): string {
  const GAP = 0.8
  const s = startAngle + GAP / 2
  const e = endAngle - GAP / 2
  if (e <= s) return ''
  const p1 = polarToCartesian(cx, cy, r1, s)
  const p2 = polarToCartesian(cx, cy, r2, s)
  const p3 = polarToCartesian(cx, cy, r2, e)
  const p4 = polarToCartesian(cx, cy, r1, e)
  const largeArc = e - s > 180 ? 1 : 0
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `A ${r2} ${r2} 0 ${largeArc} 1 ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `L ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    `A ${r1} ${r1} 0 ${largeArc} 0 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

export function FlavorSegment({
  id,
  label,
  color,
  fillOpacity,
  cx,
  cy,
  r1,
  r2,
  startAngle,
  endAngle,
  isHighlighted,
  showLabel,
  onHover,
}: FlavorSegmentProps) {
  const [isHovered, setIsHovered] = useState(false)

  const d = describeArc(cx, cy, r1, r2, startAngle, endAngle)
  const midAngle = (startAngle + endAngle) / 2
  const midR = r1 + (r2 - r1) * 0.5
  const { x: tx, y: ty } = polarToCartesian(cx, cy, midR, midAngle)
  const textRotation = midAngle > 180 ? midAngle + 90 : midAngle - 90
  const thickness = r2 - r1
  const fontSize = thickness > 55 ? 13 : thickness > 30 ? 10 : 9

  const rad = ((midAngle - 90) * Math.PI) / 180
  const liftAmt = (isHovered || isHighlighted) ? 10 : 0
  const dx = liftAmt * Math.cos(rad)
  const dy = liftAmt * Math.sin(rad)

  return (
    <g
      data-testid={`segment-${id}`}
      onMouseEnter={() => { setIsHovered(true); onHover(id, label) }}
      onMouseLeave={() => { setIsHovered(false); onHover(null, null) }}
      style={{
        transform: liftAmt > 0 ? `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)` : 'none',
        transformOrigin: `${cx}px ${cy}px`,
        transition: 'transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.22s ease',
        filter: isHovered
          ? `drop-shadow(${(-dx * 0.6).toFixed(1)}px ${(6 - dy * 0.3).toFixed(1)}px 10px rgba(0,0,0,0.45)) brightness(1.18)`
          : isHighlighted
            ? 'brightness(1.25)'
            : 'none',
        cursor: 'pointer',
      }}
    >
      <path
        d={d}
        fill={color}
        fillOpacity={isHovered || isHighlighted ? 1 : fillOpacity}
        stroke="#FAF8F5"
        strokeWidth="1"
      />
      {showLabel && (
        <text
          x={tx}
          y={ty}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight="700"
          fill="#FAF8F5"
          transform={`rotate(${textRotation}, ${tx}, ${ty})`}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {label}
        </text>
      )}
    </g>
  )
}
