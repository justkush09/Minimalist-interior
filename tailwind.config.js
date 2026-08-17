/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#070E0B',
          900: '#0C1813',
          850: '#11221B',
          800: '#172B23',
          700: '#1F3C31',
          600: '#2A4F41',
          500: '#3A6857',
        },
        charcoal: {
          950: '#090D0B',
          900: '#0F1311',
          800: '#191E1B',
          700: '#272E2A',
        },
        ivory: {
          50: '#FFFFFF',
          100: '#FAF8F5',
          200: '#F3EFEA',
          300: '#EAE3D9',
          400: '#DDD3C4',
        },
        sand: {
          100: '#F4ECE1',
          200: '#E6D7C3',
          300: '#D5C1A5',
          400: '#C2AA87',
          500: '#B0946E',
        },
        gold: {
          400: '#D4AF37',
          500: '#C5A059',
          600: '#A6823F',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Cinzel', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 35px -5px rgba(27, 54, 43, 0.4)',
        'card': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at center, rgba(17, 34, 27, 0.75) 0%, rgba(9, 13, 11, 0.95) 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(23, 43, 35, 0.7) 0%, rgba(15, 19, 17, 0.9) 100%)',
      }
    },
  },
  plugins: [],
}
