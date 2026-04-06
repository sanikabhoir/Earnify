/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  safelist: [
    { pattern: /bg-(orange|pink|blue|emerald|purple|yellow|red|cyan|rose|teal|violet|amber)-(400|500|600)/ },
    { pattern: /bg-(orange|pink|blue|emerald|purple|yellow|red|cyan|rose|teal|violet|amber)-(500|600)\/(10|20)/ },
    { pattern: /text-(orange|pink|blue|emerald|purple|yellow|red|cyan|rose|teal|violet|amber)-(400|500)/ },
    { pattern: /border-(orange|pink|blue|emerald|purple|yellow|red|cyan|rose|teal|violet|amber)-(500)\/(20|30)/ },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(251, 191, 36, 0.2)' },
          '100%': { boxShadow: '0 0 30px rgba(251, 191, 36, 0.4)' },
        },
      },
    },
  },
  plugins: [],
}
