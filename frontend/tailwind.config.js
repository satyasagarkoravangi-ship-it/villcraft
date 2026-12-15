/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Proportional 60-30-10 Craft & Governance Palette:
        // 60% Neutral Surface (cream / beige), 30% Deep Teal-Slate & Midnight Indigo (forest / adminNavy), 10% Burnished Saffron-Coral & Brass Gold (terracotta / gold)
        terracotta: {
          DEFAULT: '#D95D39',
          50: '#FDF2EE',
          100: '#FBE0D7',
          200: '#F6BEA9',
          500: '#D95D39',
          600: '#BC4928',
          700: '#99381C',
        },
        forest: {
          DEFAULT: '#1B3B48',
          50: '#EDF4F6',
          100: '#D2E3E8',
          500: '#285668',
          600: '#1B3B48',
          700: '#122A34',
        },
        cream: '#F8F7F4',
        beige: '#EAE6DF',
        gold: {
          DEFAULT: '#D4A037',
          100: '#FBF1D9',
          400: '#E2B452',
          500: '#D4A037',
          600: '#B08124',
        },
        adminNavy: {
          DEFAULT: '#16243E',
          50: '#EEF2F8',
          100: '#D7E0EE',
          700: '#223559',
          800: '#16243E',
          900: '#0D1729',
        },
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
