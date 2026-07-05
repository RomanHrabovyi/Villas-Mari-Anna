/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#e7d3b8',
        cream: '#f7f1e6',
        terracotta: '#c26a4a',
        'terracotta-dark': '#a1543a',
        olive: '#7a7c4e',
        'olive-dark': '#5c5e3a',
        sea: '#2f7c96',
        'sea-deep': '#1f5566',
        charcoal: '#2e2a26',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'sand-texture':
          'radial-gradient(circle at 20% 20%, rgba(194,106,74,0.06), transparent 40%), radial-gradient(circle at 80% 60%, rgba(47,124,150,0.05), transparent 45%)',
      },
    },
  },
  plugins: [],
}
