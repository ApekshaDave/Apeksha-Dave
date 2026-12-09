/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#FAF8FF',
          100: '#F3EEFF',
          200: '#E9DFFE',
          300: '#D8C7FC',
          400: '#B89CF8',
          500: '#9B7CE3',
          600: '#7D58C9',
          700: '#5C3B88',
          800: '#472C6B',
          900: '#2E2042',
        },
        blush: {
          50: '#FFF7FA',
          100: '#FFEBF3',
          200: '#FAD6E5',
          400: '#F29BC0',
        },
        plum: {
          50: '#F8F5FC',
          100: '#EFE8FA',
          700: '#5C3B88',
          800: '#442A68',
          900: '#2E2042',
          950: '#161021',
        },
      },
      fontFamily: {
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        blinkCursor: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 4.5s ease-in-out infinite',
        blinkCursor: 'blinkCursor 1.1s step-end infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
