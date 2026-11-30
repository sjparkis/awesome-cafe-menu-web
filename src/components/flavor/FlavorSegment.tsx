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
  const d = describeArc(cx, cy, r1, r2, startAngle, endAngle)
  const midAngle = (startAngle + endAngle) / 2
  const midR = r1 + (r2 - r1) * 0.5
  const { x: tx, y: ty } = polarToCartesian(cx, cy, midR, midAngle)
  const textRotation = midAngle > 180 ? midAngle + 90 : midAngle - 90
  const thickness = r2 - r1
  const fontSize = thickness > 55 ? 11 : 8

  return (
    <g
      data-testid={`segment-${id}`}
      onMouseEnter={() => onHover(id, label)}
      onMouseLeave={() => onHover(null, null)}
      style={{ cursor: 'pointer' }}
    >
      <path
        d={d}
        fill={color}
        fillOpacity={isHighlighted ? 1 : fillOpacity}
        stroke="#FAF8F5"
        strokeWidth="1"
        style={{
          filter: isHighlighted ? 'brightness(1.25)' : 'none',
          transition: 'fill-opacity 0.2s ease',
        }}
      />
      {showLabel && (
        <text
          x={tx}
          y={ty}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight="600"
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
