import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Button, ProgressBar, TextLink, LoadingScreen } from '@/components/ui'
import { SignupHero } from '@/components/illustrations'

export function SignUpPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleBack = () => {
    navigate('/onboarding')
  }

  const handleSignUp = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Would navigate to next step in real app
    }, 2000)
  }

  const handleLogin = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 1500)
  }

  if (isLoading) {
    return (
      <div className="page-container">
        <LoadingScreen message="Setting up your account..." />
      </div>
    )
  }

  const mobileContent = (
    <div className="page-container">
      {/* Header with back button and progress */}
      <div className="px-6 pt-6">
        <button
          onClick={handleBack}
          className="p-2 -ml-2 rounded-full hover:bg-[var(--color-background-secondary)] transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft className="w-6 h-6 text-[var(--color-text-primary)]" />
        </button>
        <ProgressBar progress={33} className="mt-2" />
      </div>

      {/* Hero Section with lavender background */}
      <div 
        className="relative overflow-hidden animate-fade-in mt-2"
        style={{ 
          background: 'linear-gradient(180deg, var(--color-background-tertiary) 0%, var(--color-background) 100%)',
          minHeight: '240px'
        }}
      >
        <div className="flex items-center justify-center py-4 px-6">
          <SignupHero className="w-full max-w-[280px] h-auto" />
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col px-8 pt-6 pb-10 bg-[var(--color-background)]">
        {/* Title */}
        <div className="animate-fade-in-up">
          <h1 
            className="text-[28px] font-serif font-bold text-center leading-tight mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Create your<br />Coinpay account
          </h1>
          
          <p 
            className="text-center text-base leading-relaxed mb-8 px-2"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Coinpay is a powerful tool that allows you to easily send, receive, and track all your transactions.
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-4 animate-fade-in-up delay-200">
          <Button
            fullWidth
            size="lg"
            onClick={handleSignUp}
            className="text-base font-semibold"
          >
            Sign up
          </Button>
          
          <Button
            fullWidth
            size="lg"
            variant="secondary"
            onClick={handleLogin}
            className="text-base font-semibold"
          >
            Log in
          </Button>
        </div>

        {/* Legal Text */}
        <div className="mt-auto pt-8 animate-fade-in delay-300">
          <p 
            className="text-center text-sm px-4"
            style={{ color: 'var(--color-text-muted)' }}
          >
            By continuing you accept our{' '}
            <TextLink to="/terms" className="text-sm">
              Terms of Service
            </TextLink>
            {' '}and{' '}
            <TextLink to="/privacy" className="text-sm">
              Privacy Policy
            </TextLink>
          </p>
        </div>
      </div>
    </div>
  )

  return mobileContent
}
