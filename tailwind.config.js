/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        abyss: '#061524',
        ocean: '#0C2B45',
        sea: '#154C73',
        mist: '#E6F3FA',
        paper: '#F6F4EE',
        ink: '#0F2536',
        inkMuted: '#436278',
        rule: '#B7CAD6',
        seaAccent: '#1F73A1',
      },
    },
  },
  plugins: [],
}
