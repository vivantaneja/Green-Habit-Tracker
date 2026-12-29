/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#f5f3ef',
        primary: {
          50: 'hsl(163 81% 95.9%)',
          100: 'hsl(163 80% 90.0%)',
          200: 'hsl(163 76% 80.4%)',
          300: 'hsl(163 72% 66.9%)',
          400: 'hsl(163 64% 51.6%)',
          500: 'hsl(163 84% 39.4%)',
          600: 'hsl(163 94% 30.4%)',
          700: 'hsl(163 94% 24.3%)',
          800: 'hsl(163 88% 19.8%)',
          900: 'hsl(163 86% 16.5%)',
          hero: 'hsl(163 94% 24.3%)',
          'on-hero': 'hsl(163 80% 90.0%)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['DM Serif Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(6 78 59 / 0.08), 0 1px 2px -1px rgb(6 78 59 / 0.08)',
      },
    },
  },
  plugins: [],
}
