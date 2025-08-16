/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Couleurs personnalisées
        gold: {
          50: '#faf7f2',
          100: '#f5efe6',
          200: '#e8d9b9',
          300: '#d4b899',
          400: '#c5a47e',
          500: '#b58c5f', // Couleur or principale
          600: '#a0724f',
          700: '#855a40',
          800: '#6d4a36',
          900: '#5a3d2e',
        },
        paper: {
          light: '#fcfaf5',
          DEFAULT: '#f5f2e9',
          dark: '#e8e4d9',
        },
        ink: {
          light: '#4a443c',
          DEFAULT: '#2a2118',
          dark: '#1a130b',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Cormorant Garamond', 'serif'],
        cursive: ['Great Vibes', 'cursive'],
      },
      animation: {
        shine: 'shine 2s linear infinite',
        float: 'float 6s ease-in-out infinite',
        pulse: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        shine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [
    // Ajoutez ici les plugins Tailwind nécessaires
  ],
};
