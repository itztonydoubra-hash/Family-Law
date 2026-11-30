/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:   '#f0f4f8',
          100:  '#d9e6f0',
          200:  '#b3cde0',
          300:  '#8db4d0',
          400:  '#679bb9',
          500:  '#4a82a3',
          600:  '#1a3a5c',
          700:  '#142d47',
          800:  '#0e2033',
          900:  '#080f19',
          DEFAULT: '#1a3a5c',
        },
        gold: {
          light:   '#f5e6b8',
          DEFAULT: '#c9a84c',
          dark:    '#a07830',
        },
      },
      animation: {
        'slide-up':   'slideUp 0.35s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in':    'fadeIn 0.25s ease-out forwards',
        'bounce-in':  'bounceIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'typing':     'typing 1.2s steps(3) infinite',
      },
      keyframes: {
        slideUp:   { from:{ opacity:'0', transform:'translateY(20px) scale(0.96)' }, to:{ opacity:'1', transform:'translateY(0) scale(1)' } },
        fadeIn:    { from:{ opacity:'0' }, to:{ opacity:'1' } },
        bounceIn:  { from:{ opacity:'0', transform:'scale(0.6)' }, to:{ opacity:'1', transform:'scale(1)' } },
        typing:    { '0%,100%':{ opacity:'0.3' }, '50%':{ opacity:'1' } },
      },
    },
  },
  plugins: [],
}
