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
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F2ECE1',
          300: '#E5DCB',
          400: '#D5C7B2',
        },
        charcoal: {
          50: '#F5F5F5',
          100: '#E5E5E5',
          800: '#2A2A2A',
          900: '#1C1C1C',
          950: '#1A1A1A',
        },
        navy: {
          50: '#F0F4FA',
          100: '#D9E3F3',
          500: '#2A4376',
          700: '#1B2A4A',
          800: '#131E35',
          900: '#0B1220',
          accent: '#4B72B2',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
