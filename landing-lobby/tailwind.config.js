/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          900: '#050711',
          800: '#0b0d16',
          700: '#111426',
        },
        accent: {
          cyan: '#00E5FF',
          lime: '#A4FF3F',
          amber: '#FFB347',
        },
      },
      fontFamily: {
        display: ['"Rajdhani"', '"Orbitron"', 'sans-serif'],
        body: ['"Inter"', '"Space Grotesk"', 'sans-serif'],
      },
      backgroundImage: {
        'noise-overlay': "linear-gradient(120deg, rgba(0,0,0,0.65), rgba(5,7,17,0.9))",
      },
      boxShadow: {
        panel: '0 10px 30px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}

