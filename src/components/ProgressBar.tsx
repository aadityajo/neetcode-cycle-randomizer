interface ProgressBarProps {
  value: number    // 0–100
  className?: string
  animated?: boolean
}

export function ProgressBar({ value, className = '', animated = false }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value))

  return (
    <div className={`h-2 w-full rounded-full bg-surface-700 overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-[width] duration-500 ease-out ${animated ? 'animate-pulse-soft' : ''}`}
        style={{ width: `${pct}%` }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  )
}
