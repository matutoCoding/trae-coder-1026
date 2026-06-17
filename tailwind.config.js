/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        ocean: {
          900: '#0A1628',
          800: '#0D1F3C',
          700: '#0D3B66',
          600: '#1A4A7A',
          500: '#1A6FB5',
        },
        cyan: {
          glow: '#00E5CC',
        },
        gold: {
          accent: '#F0B429',
        },
      },
      fontFamily: {
        heading: ['Rajdhani', 'sans-serif'],
        body: ['Noto Sans SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
