/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B1F3A', // Espresso Brown
        secondary: '#B8862B', // Brushed Gold
        accent: '#CBD5E1', // Sand Beige
        background: '#0B1F3A',
        dark: '#0B1F3A',
        espresso: {
          DEFAULT: '#0B1F3A',
          dark: '#07162B',
          medium: '#142B4D',
          light: '#1A3358',
          card: '#142B4D',
        },
        cocoa: {
          DEFAULT: '#142B4D',
          dark: '#0B1F3A',
          light: '#1A3358',
        },
        taupe: {
          DEFAULT: '#64748B',
          light: '#8392A8',
          dark: '#475569',
        },
        bronze: {
          DEFAULT: '#9A6F1E',
          light: '#D4A852',
          dark: '#1E4C8C',
        },
        gold: {
          DEFAULT: '#B8862B',
          light: '#E3C27A',
          bright: '#CBD5E1',
          dark: '#9A6F1E',
          muted: '#64748B',
        },
        sand: {
          DEFAULT: '#CBD5E1',
          light: '#F1F5F9',
          dark: '#94A3B8',
        },
        charcoal: {
          DEFAULT: '#2A2A2A',
          dark: '#1F1F1F',
          light: '#3A3A3A',
        },
        forest: {
          DEFAULT: '#0B1F3A',
          dark: '#07162B',
          medium: '#142B4D',
          light: '#1A3358',
          card: '#142B4D',
        },
        cream: {
          DEFAULT: '#CBD5E1',
          light: '#F1F5F9',
          medium: '#B6C2D2',
          dark: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
        display: ['"Montserrat"', 'sans-serif'],
        serif: ['"Montserrat"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -15px rgba(11, 31, 58, 0.12)',
        gold: '0 10px 40px -10px rgba(184, 134, 43, 0.4)',
        deep: '0 30px 80px -20px rgba(7, 22, 43, 0.6)',
        card: '0 12px 32px rgba(0, 0, 0, 0.25)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E3C27A 0%, #B8862B 50%, #9A6F1E 100%)',
        'forest-gradient': 'linear-gradient(180deg, #0B1F3A 0%, #07162B 100%)',
        'espresso-gradient': 'linear-gradient(180deg, #142B4D 0%, #0B1F3A 100%)',
        'cream-gradient': 'linear-gradient(180deg, #F1F5F9 0%, #CBD5E1 100%)',
      },
      keyframes: {
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'kenburns': {
          '0%': { transform: 'scale(1) translate(0,0)' },
          '50%': { transform: 'scale(1.12) translate(0.8%, -0.8%)' },
          '100%': { transform: 'scale(1) translate(0,0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.85, transform: 'scale(1.03)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 16s linear infinite',
        'kenburns': 'kenburns 14s ease-in-out infinite',
        'marquee': 'marquee 35s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
