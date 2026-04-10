/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#e6fff9',
          100: '#b3ffef',
          200: '#66ffe0',
          300: '#00f5ce',
          400: '#00e5c0',
          500: '#00C9A7',   // primary teal
          600: '#00a389',
          700: '#007a67',
          800: '#005245',
          900: '#002a23',
        },
        coral: {
          400: '#ff6b81',
          500: '#FF4D6D',
          600: '#e6003a',
        },
        dark: {
          900: '#03080C',
          800: '#060D13',
          700: '#0A1520',
          600: '#0F1F2E',
          500: '#152839',
          400: '#1E3347',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(174,100%,40%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(355,100%,65%,0.10) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(174,100%,30%,0.10) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0,201,167,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0,201,167,0.7), 0 0 80px rgba(0,201,167,0.3)' },
        },
      },
      boxShadow: {
        'glow-teal': '0 0 30px rgba(0,201,167,0.4)',
        'glow-coral': '0 0 30px rgba(255,77,109,0.4)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
        'card': '0 20px 60px rgba(0,0,0,0.5)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
