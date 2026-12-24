/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#dce5ee',
          200: '#bccce0',
          300: '#8eaac9',
          400: '#5a81ad',
          500: '#37608f',
          600: '#274b75',
          700: '#1f3c5e',
          800: '#142f4d',
          900: '#0f2b47',
          950: '#091a2a',
        },
        gold: {
          50: '#faf6ed',
          100: '#f3e9d2',
          200: '#e6d0a3',
          300: '#d8b66f',
          400: '#cca24c',
          500: '#c5a45e',
          600: '#a9843f',
          700: '#896632',
          800: '#6f512c',
          900: '#5b4227',
        },
        slatebg: '#f4f6f9',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
