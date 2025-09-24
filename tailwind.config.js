/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(205, 30%, 15%)',
        accent: 'hsl(35, 90%, 60%)',
        primary: 'hsl(200, 85%, 55%)',
        surface: 'hsl(205, 30%, 20%)',
        'text-primary': 'hsl(200, 20%, 90%)',
        'text-secondary': 'hsl(200, 20%, 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(205, 30%, 15%, 0.24)',
      },
      spacing: {
        'content': '20px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
}