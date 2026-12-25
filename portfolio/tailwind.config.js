import { CHARCOAL, INK, LIME } from './src/lib/colours';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { lime: LIME, ink: INK, charcoal: CHARCOAL },
      fontFamily: { sans: ['Archivo', 'Arial', 'sans-serif'] },
      spacing: { section: 'clamp(56px, 7vw, 104px)' },
    },
  },
  plugins: [],
};
