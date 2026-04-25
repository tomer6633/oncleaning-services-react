export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { oswald: ['Oswald','sans-serif'], inter: ['Inter','sans-serif'] },
      colors: {
        brand: { DEFAULT:'#0EA5E9', dark:'#0369A1', light:'#F0F9FF' },
        dark: '#0F172A',
      }
    }
  },
  plugins: []
}
