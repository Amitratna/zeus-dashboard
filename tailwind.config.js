/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zeus-dark': '#0f0f23',
        'zeus-card': 'rgba(255,255,255,0.05)',
        'zeus-accent': '#00d4ff',
        'zeus-purple': '#7c3aed',
      },
    },
  },
  plugins: [],
}
