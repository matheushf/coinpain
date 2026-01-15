import { cn } from '@/lib/utils'

interface PhoneFrameProps {
  children: React.ReactNode
  className?: string
}

export function PhoneFrame({ children, className }: PhoneFrameProps) {
  return (
    <div className={cn('phone-frame flex flex-col', className)}>
      {children}
    </div>
  )
}

interface StatusBarProps {
  time?: string
  className?: string
}

export function StatusBar({ time = '9:41', className }: StatusBarProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between px-6 pt-3 pb-1',
        className
      )}
    >
      {/* Time */}
      <span className="text-sm font-semibold text-[var(--color-text-primary)]">
        {time}
      </span>

      {/* Dynamic Island */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-full" />

      {/* Status Icons */}
      <div className="flex items-center gap-1">
        {/* Signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none" className="text-[var(--color-text-primary)]">
          <rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor" />
          <rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor" />
          <rect x="10" y="2" width="3" height="10" rx="1" fill="currentColor" />
          <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" className="text-[var(--color-text-primary)]">
          <path
            d="M8 2.5C10.5 2.5 12.7 3.4 14.3 5L15.7 3.6C13.7 1.6 11 0.5 8 0.5C5 0.5 2.3 1.6 0.3 3.6L1.7 5C3.3 3.4 5.5 2.5 8 2.5ZM8 6.5C9.4 6.5 10.7 7 11.7 7.8L13.1 6.4C11.7 5.3 9.9 4.5 8 4.5C6.1 4.5 4.3 5.3 2.9 6.4L4.3 7.8C5.3 7 6.6 6.5 8 6.5ZM8 10.5C7.2 10.5 6.5 10.8 6 11.3L8 13.5L10 11.3C9.5 10.8 8.8 10.5 8 10.5Z"
            fill="currentColor"
          />
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none" className="text-[var(--color-text-primary)]">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="2" y="2" width="18" height="8" rx="1.5" fill="currentColor" />
          <path d="M23 4V8C24 7.5 24 4.5 23 4Z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  )
}

export function HomeIndicator({ className }: { className?: string }) {
  return (
    <div className={cn('flex justify-center pb-2 pt-4', className)}>
      <div className="w-[134px] h-[5px] bg-[var(--color-text-primary)] rounded-full opacity-20" />
    </div>
  )
}
