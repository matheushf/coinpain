import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { OnboardingPage, SignUpPage } from '@/pages'

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          {/* Placeholder routes for legal pages */}
          <Route path="/terms" element={<PlaceholderPage title="Terms of Service" />} />
          <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

// Simple placeholder for legal pages
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="page-container flex items-center justify-center">
      <div className="text-center p-6">
        <h1 className="text-2xl font-serif mb-4" style={{ color: 'var(--color-text-primary)' }}>
          {title}
        </h1>
        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          This page is coming soon.
        </p>
        <a 
          href="/signup" 
          className="mt-4 inline-block text-[var(--color-primary)] underline"
        >
          Go back
        </a>
      </div>
    </div>
  )
}

export default App
