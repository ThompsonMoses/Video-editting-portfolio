export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        hero: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
      },
      colors: {
        bg: '#0d0d0d',
        card: '#161616',
      },
    },
  },
  plugins: [],
}