export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 60px rgba(0, 150, 255, 0.18)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(56, 189, 248, 0.24), transparent 40%), linear-gradient(135deg, #0f172a 20%, #020617 100%)',
      },
    },
  },
  plugins: [],
}
