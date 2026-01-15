import { cn } from '@/lib/utils'

interface StepperProps {
  totalSteps: number
  currentStep: number
  onStepClick?: (step: number) => void
  className?: string
}

export function Stepper({
  totalSteps,
  currentStep,
  onStepClick,
  className,
}: StepperProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {Array.from({ length: totalSteps }, (_, index) => {
        const isActive = index === currentStep
        const isPast = index < currentStep

        return (
          <button
            key={index}
            onClick={() => onStepClick?.(index)}
            disabled={!onStepClick}
            className={cn(
              'transition-all duration-300 rounded-full h-2',
              isActive
                ? 'w-2 bg-[var(--color-primary)]'
                : 'w-8 bg-[var(--color-text-muted)] opacity-40',
              isPast && 'bg-[var(--color-primary)] opacity-60',
              onStepClick && 'cursor-pointer hover:opacity-80',
              !onStepClick && 'cursor-default'
            )}
            aria-label={`Step ${index + 1} of ${totalSteps}`}
            aria-current={isActive ? 'step' : undefined}
          />
        )
      })}
    </div>
  )
}
