# Coinpay - Fintech Mobile App

A sleek, modern fintech application frontend built with React, TypeScript, and Tailwind CSS. This project showcases an onboarding flow and sign-up experience with beautiful animations and dark theme support.

![Coinpay Preview](https://via.placeholder.com/800x400?text=Coinpay+Fintech+App)

## 🚀 Features

- **Modern Stack**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Dark Theme Support**: System preference detection + manual toggle
- **Responsive Design**: Mobile-first approach with phone frame preview on desktop
- **Smooth Animations**: CSS animations with staggered delays for polish
- **Reusable Components**: Button, Stepper, TextLink, ProgressBar, Loader, and more
- **Type-Safe**: Full TypeScript implementation with proper types

## 📱 Screens Implemented

1. **Onboarding Flow** (`/onboarding`)
   - Multi-step carousel with swipe-like animations
   - Step indicator with clickable navigation
   - SVG illustrations (Handshake + Shield, Handshake + Clipboard)

2. **Sign Up Page** (`/signup`)
   - Hero section with decorative illustration
   - Primary and secondary button variants
   - Progress bar indicator
   - Legal links (Terms of Service, Privacy Policy)

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| TypeScript | Type Safety |
| Vite 7 | Build Tool |
| Tailwind CSS 4 | Styling |
| React Router 7 | Navigation |
| Lucide React | Icons |
| CVA | Component Variants |

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── button.tsx         # Button with variants (primary, secondary, ghost, link)
│   │   ├── stepper.tsx        # Pagination dots component
│   │   ├── text-link.tsx      # Styled link component
│   │   ├── progress-bar.tsx   # Progress indicator
│   │   ├── phone-frame.tsx    # Mobile frame wrapper + StatusBar + HomeIndicator
│   │   ├── loader.tsx         # Loading spinner + Skeleton + LoadingScreen
│   │   └── index.ts           # Barrel exports
│   └── illustrations/         # SVG illustration components
│       ├── handshake-shield.tsx
│       ├── handshake-clipboard.tsx
│       ├── signup-hero.tsx
│       └── index.ts
├── context/
│   └── ThemeContext.tsx       # Dark/light theme provider
├── pages/
│   ├── Onboarding.tsx         # Onboarding carousel page
│   ├── SignUp.tsx             # Sign up / login page
│   └── index.ts
├── lib/
│   └── utils.ts               # Utility functions (cn helper)
├── App.tsx                    # Main app with routing
├── main.tsx                   # Entry point
└── index.css                  # Global styles + CSS variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Yarn or npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd coinpain

# Install dependencies
yarn install
# or
npm install
```

### Development

```bash
# Start the development server
yarn dev
# or
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
# Build for production
yarn build
# or
npm run build

# Preview production build
yarn preview
# or
npm run preview
```

## 🎨 Design System

### Colors

The app uses CSS custom properties for theming:

| Variable | Light | Dark |
|----------|-------|------|
| `--color-primary` | `#4F46E5` | `#818CF8` |
| `--color-background` | `#FFFFFF` | `#0F0D1A` |
| `--color-text-primary` | `#1F2937` | `#F9FAFB` |

### Typography

- **Headings**: Playfair Display (serif)
- **Body**: DM Sans (sans-serif)

### Components

All UI components follow the shadcn/ui pattern with:
- **CVA** for variant management
- **Tailwind** for styling
- **CSS Variables** for theming
- **Full TypeScript** support

## 🌙 Dark Theme

Toggle dark mode by:
1. System preference (automatic)
2. Programmatically via `useTheme()` hook

```tsx
import { useTheme } from '@/context/ThemeContext'

function MyComponent() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      Current: {theme}
    </button>
  )
}
```

## 📝 License

This project was created for a frontend take-home assessment.

---

Built with ❤️ using React + TypeScript + Tailwind CSS
