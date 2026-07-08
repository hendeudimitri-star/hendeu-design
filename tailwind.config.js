/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        accent: 'var(--accent)',
        'accent-sky': 'var(--accent-sky)',
        navy: '#10367D',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
