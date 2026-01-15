import { cn } from '@/lib/utils'

interface SignupHeroProps {
  className?: string
}

export function SignupHero({ className }: SignupHeroProps) {
  return (
    <svg
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-full h-auto', className)}
    >
      {/* Background decorative leaves */}
      <g opacity="0.6">
        {/* Left leaf */}
        <path
          d="M60 180C60 180 40 150 50 120C60 90 80 100 80 100C80 100 70 130 75 150C80 170 60 180 60 180Z"
          fill="var(--color-illustration-secondary)"
          className="animate-fade-in"
          style={{ animationDelay: '300ms' }}
        />
        <path
          d="M55 190C55 190 45 170 48 150"
          stroke="var(--color-illustration-secondary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Right leaf */}
        <path
          d="M250 170C250 170 260 140 250 115C240 90 220 105 220 105C220 105 235 130 230 150C225 170 250 170 250 170Z"
          fill="var(--color-illustration-secondary)"
          className="animate-fade-in"
          style={{ animationDelay: '400ms' }}
        />
      </g>

      {/* Phone mockup */}
      <g className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        {/* Phone body */}
        <rect
          x="100"
          y="30"
          width="90"
          height="160"
          rx="12"
          fill="var(--color-background)"
          stroke="var(--color-illustration-primary)"
          strokeWidth="2"
        />
        
        {/* Screen area */}
        <rect
          x="108"
          y="45"
          width="74"
          height="130"
          rx="4"
          fill="var(--color-background-secondary)"
        />
        
        {/* Profile avatar */}
        <circle
          cx="145"
          cy="75"
          r="20"
          fill="var(--color-illustration-secondary)"
          opacity="0.5"
        />
        <circle
          cx="145"
          cy="70"
          r="8"
          fill="var(--color-illustration-primary)"
          opacity="0.3"
        />
        <path
          d="M130 85C130 85 135 95 145 95C155 95 160 85 160 85"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.3"
        />
        
        {/* Input fields */}
        <rect
          x="115"
          y="105"
          width="60"
          height="8"
          rx="2"
          fill="var(--color-illustration-primary)"
          opacity="0.2"
        />
        <rect
          x="115"
          y="118"
          width="45"
          height="8"
          rx="2"
          fill="var(--color-illustration-primary)"
          opacity="0.15"
        />
        
        {/* Dots/Password indicator */}
        <g opacity="0.4">
          <circle cx="120" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="128" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="136" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="144" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="152" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="160" cy="138" r="2" fill="var(--color-illustration-primary)" />
          <circle cx="168" cy="138" r="2" fill="var(--color-illustration-primary)" />
        </g>
        
        {/* Button */}
        <rect
          x="115"
          y="152"
          width="60"
          height="15"
          rx="7.5"
          fill="var(--color-illustration-accent)"
          opacity="0.7"
        />
      </g>

      {/* Person sitting */}
      <g className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        {/* Body/Torso */}
        <ellipse
          cx="210"
          cy="175"
          rx="25"
          ry="20"
          fill="white"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
        />
        
        {/* Head */}
        <circle
          cx="210"
          cy="140"
          r="18"
          fill="var(--color-illustration-skin)"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
        />
        
        {/* Hair */}
        <path
          d="M195 130C195 130 195 120 210 118C225 116 228 130 228 130C228 130 225 125 210 125C195 125 195 130 195 130Z"
          fill="var(--color-illustration-hair)"
        />
        <path
          d="M192 135C192 135 190 125 200 120"
          stroke="var(--color-illustration-hair)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        {/* Face details */}
        <circle cx="203" cy="138" r="1.5" fill="var(--color-illustration-primary)" opacity="0.6" />
        <circle cx="217" cy="138" r="1.5" fill="var(--color-illustration-primary)" opacity="0.6" />
        <path
          d="M206 147C206 147 210 150 214 147"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        
        {/* Legs crossed */}
        <path
          d="M185 185C185 185 180 200 175 205C170 210 180 215 185 210C190 205 200 195 200 195"
          fill="var(--color-illustration-hair)"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
        />
        <path
          d="M235 185C235 185 240 200 245 205C250 210 240 215 235 210C230 205 220 195 220 195"
          fill="var(--color-illustration-hair)"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
        />
        
        {/* Arms holding phone */}
        <path
          d="M190 165C190 165 180 175 175 180"
          stroke="var(--color-illustration-skin)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M230 165C230 165 235 170 240 175"
          stroke="var(--color-illustration-skin)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Small phone in hand */}
        <rect
          x="230"
          y="168"
          width="20"
          height="35"
          rx="4"
          fill="var(--color-background)"
          stroke="var(--color-illustration-primary)"
          strokeWidth="1.5"
        />
        <rect
          x="233"
          y="173"
          width="14"
          height="25"
          rx="2"
          fill="var(--color-illustration-secondary)"
          opacity="0.5"
        />
      </g>

      {/* Decorative elements */}
      <circle
        cx="80"
        cy="60"
        r="3"
        fill="var(--color-illustration-primary)"
        opacity="0.3"
        className="animate-pulse"
      />
      <circle
        cx="260"
        cy="50"
        r="4"
        fill="var(--color-illustration-secondary)"
        opacity="0.5"
        className="animate-pulse"
        style={{ animationDelay: '500ms' }}
      />
      <circle
        cx="270"
        cy="90"
        r="2"
        fill="var(--color-illustration-primary)"
        opacity="0.3"
        className="animate-pulse"
        style={{ animationDelay: '1000ms' }}
      />
    </svg>
  )
}
