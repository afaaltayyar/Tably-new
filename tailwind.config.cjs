/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html','./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { primary:'#0F172A', accent:'#2563EB', success:'#16A34A', danger:'#DC2626', neutral:'#F1F5F9' }
    },
    fontFamily:{ sans:['ui-sans-serif','system-ui','Segoe UI','Roboto','Inter','Arial'] }
  },
  plugins: []
};