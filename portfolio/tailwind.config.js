/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0A0F18',
          elev: '#111826',
        },
        brand: {
          cyan: '#22D3EE',
          sky: '#38BDF8',
          blue: '#4F7CFF',
        },
        ink: {
          DEFAULT: '#E6EDF5',
          muted: '#8A99AD',
        },
      },
      fontFamily: {
        display: ['Kanit', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #22D3EE 0%, #38BDF8 45%, #4F7CFF 100%)',
      },
      boxShadow: {
        glow: '0 0 60px rgba(34, 211, 238, 0.15)',
      },
    },
  },
  plugins: [],
}
