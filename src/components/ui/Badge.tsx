interface BadgeProps {
  label: string
  className?: string
}

export function Badge({ label, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium bg-terracotta/15 text-terracotta rounded-full ${className}`}
    >
      {label}
    </span>
  )
}
