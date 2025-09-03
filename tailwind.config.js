/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins'],
      },
      colors: {
        primary: {
          50: '#e6f3f3',
          100: '#bfe0e0',
          200: '#80c1c1',
          300: '#409e9e',
          400: '#1f6f6f',
          500: '#0c4848', // Glavna - tvoja željena boja
          600: '#093a3a',
          700: '#072c2c',
          800: '#041d1d',
          900: '#020f0f',
          950: '#010707',
        },

        secondary: {
          50: '#fdfcf9',
          100: '#f9f6ee',
          200: '#f0e6cf',
          300: '#e6d6b0',
          400: '#dcb680',
          500: '#deb45e', // Glavna - svetlija, prijatna, bežasto-zlatna
          600: '#a28257',
          700: '#7a613f',
          800: '#534128',
          900: '#2b2110',
          950: '#161008',
        },

        suplementary: {
          50: '#F7FCF5',
          100: '#E9F5E6',
          200: '#C7E2BF',
          300: '#A4CF99',
          400: '#81BC72',
          500: '#5A8D3F', // Vaša glavna nijansa
          600: '#4D7D31',
          700: '#3D6526',
          800: '#2E4C1C',
          900: '#1E3311',
          950: '#15210B',
        },

        neutral: {
          50: '#ffffff',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },

        error: '#be123c',
        success: '#2E7D32',
        platinum: '#6b88c3',
        highlight: '#F2C75E',
      },
    },
  },
  plugins: [],
};
