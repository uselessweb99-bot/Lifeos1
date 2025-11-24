module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}','./components/**/*.{js,jsx,ts,tsx}','./pages/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: { bg:'#05050a', surface:'#0e1014', muted:'#9CA3AF', accent:'#58A6FF', gold:'#C7A24A' },
      fontFamily: { sans: ['Inter','ui-sans-serif','system-ui'] },
      boxShadow: { 'soft-lg':'0 12px 50px rgba(2,6,23,0.75)' }
    }
  },
  plugins: [],
}
