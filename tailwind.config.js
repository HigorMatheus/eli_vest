/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f0f',
        paper: '#fafaf8',
        lime: {
          DEFAULT: '#c8f04a',
          dark: '#9dbd2e',
        },
        surface: '#1a1a18',
        surface2: '#242420',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
