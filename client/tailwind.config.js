/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        slate: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#262626',
          800: '#171717',
          900: '#0a0a0a',
          950: '#000000',
        },
        primary: {
          50: '#fdf2f4',
          100: '#fbe5e8',
          200: '#f5ccd2',
          300: '#eb9aa6',
          400: '#d85c70',
          500: '#a8243b',
          600: '#800020',
          700: '#6b001b',
          800: '#560016',
          900: '#420011',
        },
      },
    },
  },
  plugins: [],
};
