/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#04101f',
          900: '#071a33',
          800: '#0a2547',
          700: '#10345f',
          100: '#dbeafe',
          50: '#eff6ff',
        },
        solar: {
          300: '#ffd34d',
          400: '#ffc21a',
          500: '#f5a800',
          600: '#d98e00',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-system', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-system', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px rgba(7, 26, 51, 0.12)',
        card: '0 10px 30px rgba(7, 26, 51, 0.08)',
      },
    },
  },
  plugins: [],
}
