/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        protech: {
          dark:    '#1a3d1a',
          DEFAULT: '#2d5c2d',
          mid:     '#3d7a3d',
          light:   '#e8f5e8',
          gold:    '#a07830',
          'gold-light': '#c4973c',
          'gold-bg':    '#fdf6e8',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card:  '0 1px 3px 0 rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.04)',
        'card-md': '0 4px 16px -2px rgba(0,0,0,.08), 0 2px 6px -2px rgba(0,0,0,.04)',
        sidebar: '4px 0 24px -4px rgba(0,0,0,.18)',
      },
      backgroundImage: {
        'protech-sidebar': 'linear-gradient(180deg, #1a3d1a 0%, #2d5c2d 60%, #1a3d1a 100%)',
      },
    },
  },
  plugins: [],
}
