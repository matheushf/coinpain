import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Stepper } from '@/components/ui'
import { HandshakeShield, HandshakeClipboard } from '@/components/illustrations'
import { cn } from '@/lib/utils'

interface OnboardingStep {
  id: number
  title: string
  description: string
  illustration: React.ComponentType<{ className?: string }>
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: 0,
    title: 'Trusted by millions of people, part of one part',
    description: 'Join a global community that trusts Coinpay for secure and reliable transactions.',
    illustration: HandshakeShield,
  },
  {
    id: 1,
    title: 'Spend money abroad, and track your expense',
    description: 'Travel worry-free with real-time expense tracking and competitive exchange rates.',
    illustration: HandshakeClipboard,
  },
  {
    id: 2,
    title: 'Receive money from anywhere in the world',
    description: 'Get paid instantly from friends, family, or businesses anywhere around the globe.',
    illustration: HandshakeShield,
  },
]

export function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right')
  const navigate = useNavigate()

  const currentStepData = onboardingSteps[currentStep]
  const isLastStep = currentStep === onboardingSteps.length - 1

  const handleNext = useCallback(() => {
    if (isAnimating) return

    if (isLastStep) {
      navigate('/signup')
      return
    }

    setIsAnimating(true)
    setSlideDirection('right')
    
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1)
      setIsAnimating(false)
    }, 300)
  }, [isLastStep, isAnimating, navigate])

  const handleStepClick = useCallback((step: number) => {
    if (isAnimating || step === currentStep) return

    setIsAnimating(true)
    setSlideDirection(step > currentStep ? 'right' : 'left')
    
    setTimeout(() => {
      setCurrentStep(step)
      setIsAnimating(false)
    }, 300)
  }, [currentStep, isAnimating])

  const Illustration = currentStepData.illustration

  return (
    <div className="page-container">
      {/* Main Content - Flex column with justify-between */}
      <div className="flex-1 flex flex-col items-center justify-between px-6 py-8">
        {/* Spacer to push icon to middle */}
        <div />

        {/* Icon - Middle */}
        <div
          className={cn(
            'w-full transition-all duration-300 flex items-center justify-center',
            isAnimating && slideDirection === 'right' && 'opacity-0 translate-x-8',
            isAnimating && slideDirection === 'left' && 'opacity-0 -translate-x-8',
            !isAnimating && 'opacity-100 translate-x-0'
          )}
        >
          <Illustration className="w-full h-auto" />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-4 w-full">
          {/* Dots + Title */}
          <div className="flex flex-col items-center gap-4">
            <Stepper
              totalSteps={onboardingSteps.length}
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />
            <h1
              className={cn(
                'text-[28px] text-center font-serif leading-tight transition-all duration-300',
                isAnimating && 'opacity-0',
                !isAnimating && 'opacity-100'
              )}
              style={{ color: 'var(--color-text-primary)' }}
            >
              {currentStepData.title}
            </h1>
          </div>

          {/* Button */}
          <div className="w-full flex justify-center">
            <Button
              fullWidth
              size="lg"
              onClick={handleNext}
              className="text-base font-semibold lg:max-w-[200px]"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
