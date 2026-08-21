/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        campaign: {
          navy: {
            900: '#06142E',
            800: '#0B2545',
            700: '#134074',
            600: '#1D4ED8',
            500: '#2563EB',
            100: '#EFF6FF',
          },
          gold: {
            400: '#FDE047',
            500: '#FACC15',
            600: '#EAB308',
            700: '#CA8A04',
          },
          orange: {
            500: '#F97316',
            600: '#EA580C',
            700: '#C2410C',
          },
          green: {
            500: '#10B981',
            600: '#059669',
          }
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Montserrat', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(250, 204, 21, 0.4)',
        'glow-navy': '0 0 30px rgba(19, 64, 116, 0.5)',
        'glow-orange': '0 0 25px rgba(234, 88, 12, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-soft': 'bounce 2s infinite',
        'wave-bar': 'wave 1.2s ease-in-out infinite alternate',
      },
      keyframes: {
        wave: {
          '0%': { height: '15%' },
          '100%': { height: '95%' }
        }
      }
    },
  },
  plugins: [],
}
