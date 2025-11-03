/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0C0C12',
        'gold-accent': '#C9A36E',
        'neon-cyan': '#00E1D9',
        'space-gray': '#1A1A2E',
        'electric-blue': '#00D4FF',
        'deep-space': '#0A0A0F',
      },
      backgroundColor: {
        'glass-dark': 'rgba(12, 12, 18, 0.8)',
        'dark-cine': '#0C0C12',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(201, 163, 110, 0.3)',
        'neon-glow': '0 0 15px rgba(0, 225, 217, 0.5)',
        'gold-glow': '0 0 25px rgba(201, 163, 110, 0.4)',
      },
      backgroundImage: {
        'space-gradient': 'linear-gradient(135deg, #0C0C12 0%, #1A1A2E 50%, #0A0A0F 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C9A36E 0%, #E6C9A8 100%)',
        'neon-gradient': 'linear-gradient(135deg, #00E1D9 0%, #00D4FF 100%)',
      },
    },
  },
  plugins: [],
}