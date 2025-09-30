/** @type {import('tailwindcss').Config} */
import { fontFamily } from 'tailwindcss/defaultTheme'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F9FA', // Very light grey, almost white
        surface: '#FFFFFF',    // Pure white for cards, forms, sidebar
        primary: '#4A90E2',    // Main blue
        secondary: '#A7C7ED',   // Lighter blue for subtle accents
        accent: '#F472B6',     // Pink/Magenta
        text: '#212529',       // Dark text
        'text-secondary': '#6C757D', // Medium grey for secondary text
        border: '#E9ECEF',     // Light grey for borders
        success: '#28A745',    // Green
        warning: '#FFC107',    // Orange
        error: '#DC3545',      // Red
      },
      fontFamily: {
        sans: ['Inter', ...fontFamily.sans],
      },
      borderRadius: {
        'xl': '1rem', // More rounded corners for cards and buttons
        '2xl': '1.5rem',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)', // Subtle shadow for cards
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 5px var(--tw-colors-primary)' },
          '50%': { boxShadow: '0 0 20px var(--tw-colors-primary), 0 0 30px var(--tw-colors-secondary)' },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'glow': 'glow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
