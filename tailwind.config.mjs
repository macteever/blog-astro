/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#203963',
        secondary: '#1A335E',
        'warm-white': '#FFFCFA',
      },
      fontFamily: {
        andada: ['"Andada Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Custom colors variables css
    function ({ addBase, theme }) {
      addBase({
        ':root': {
          '--color-secondary': theme('colors.secondary'),
          '--color-primary': theme('colors.primary'),
          '--color-warm-white': theme('colors.warm-white'),
          '--color-white': theme('colors.white'),
          '--color-black': theme('colors.black'),
        },
      });
    },
  ],
};