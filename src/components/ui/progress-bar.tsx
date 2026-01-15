import { cn } from '@/lib/utils'

interface ProgressBarProps {
  progress: number // 0 to 100
  className?: string
  showLabel?: boolean
}

export function ProgressBar({ progress, className, showLabel = false }: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  return (
    <div className={cn('w-full', className)}>
      <div className="h-1 w-full bg-[var(--color-border)] rounded-full overflow-hidden">
        <div
          className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${clampedProgress}%` }}
          role="progressbar"
          aria-valuenow={clampedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-[var(--color-text-muted)] mt-1">
          {clampedProgress}%
        </span>
      )}
    </div>
  )
}
