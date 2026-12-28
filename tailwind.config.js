/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090909',
        surface: '#111111',
        'surface-elevated': '#151515',
        paper: '#F4F1EB',
        coral: '#FF493D',
        'coral-dark': '#E63B30',
        muted: '#999999',
        hairline: '#242424',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Archivo Black"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        tighterDisplay: '-0.01em',
      },
    },
  },
  plugins: [],
};
