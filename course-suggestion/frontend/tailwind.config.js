/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0D1117',
          50: '#F0EDE8',
          100: '#E8E2D9',
          900: '#0D1117',
          950: '#070A0E',
        },
        parchment: {
          DEFAULT: '#F5EDD9',
          50: '#FFFCF5',
          100: '#F5EDD9',
          200: '#EAD9B4',
          300: '#D5B882',
        },
        forest: {
          DEFAULT: '#1B4332',
          50: '#E8F5EE',
          100: '#C3E6D0',
          300: '#52B788',
          400: '#2D6A4F',
          500: '#1B4332',
          600: '#143326',
          700: '#0D2218',
        },
        gold: {
          DEFAULT: '#B7892A',
          300: '#F4C54D',
          400: '#D4A032',
          500: '#B7892A',
          600: '#8A6420',
        },
        rust: {
          DEFAULT: '#A63D2F',
          400: '#D4523F',
          500: '#A63D2F',
        }
      },
      backgroundImage: {
        'paper': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        'ink-grid': 'linear-gradient(rgba(27,67,50,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(27,67,50,0.06) 1px, transparent 1px)',
      },
      boxShadow: {
        'editorial': '8px 8px 0px #1B4332',
        'editorial-gold': '8px 8px 0px #B7892A',
        'editorial-sm': '4px 4px 0px #1B4332',
        'inset-warm': 'inset 0 2px 8px rgba(183,137,42,0.15)',
        'card': '0 4px 24px rgba(13,17,23,0.12), 0 1px 4px rgba(13,17,23,0.08)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'slide-right': 'slideRight 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        }
      }
    },
  },
  plugins: [],
}
