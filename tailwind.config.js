export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'Inter Fallback', 'system-ui', 'sans-serif'] },
      colors: { ink: '#000000', paper: '#F5F5F5', accent: '#F54B32', soft: '#E9E9E9' },
    },
  },
  plugins: [],
}
