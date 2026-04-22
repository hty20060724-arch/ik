/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050B18',
        primary: '#00D4FF',
        secondary: '#7B61FF',
        accent: '#00FF88',
        text: '#E8F4FD',
      },
      fontFamily: {
        mono: ['"Space Mono"', 'monospace'],
        sans: ['Rajdhani', 'sans-serif'],
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(0,212,255,0)' },
          '50%': { boxShadow: '0 0 24px rgba(0,212,255,0.35)' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
