/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#111111',
        obsidian: '#181715',
        champagne: '#D6B77B',
        'champagne-light': '#EAD6AE',
        'champagne-dark': '#B39153',
        ivory: '#F2EBDD',
        'ivory-soft': '#FAF6EE',
        beige: '#D9CBB8',
        bronze: '#8B7048',
        blush: '#E4BFC2',
        'blush-deep': '#C9969B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        luxury: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
        gold: '0 0 30px rgba(214, 183, 123, 0.25)',
        polaroid: '0 20px 45px -12px rgba(17, 17, 17, 0.22), 0 4px 12px rgba(17, 17, 17, 0.08)',
      },
      letterSpacing: {
        editorial: '0.22em',
        wideplus: '0.32em',
      },
    },
  },
  plugins: [],
}
