/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        champagne: {
          light: '#E2C275',
          DEFAULT: '#C5A059',
          dark: '#B08D4A',
        },
        navy: {
          light: '#2C3E50',
          DEFAULT: '#1A252F',
          dark: '#0D1318',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
