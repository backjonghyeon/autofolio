/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pnu: {
          blue: '#005BAC',
          'blue-dark': '#00478A',
          'blue-light': '#EFF6FF',
          navy: '#002F6C',
          'navy-dark': '#001F48',
          green: '#008E5B',
          'green-light': '#ECFDF5',
        },
        teal: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#3b82f6',
          500: '#005BAC',
          600: '#005BAC',
          700: '#002F6C',
          800: '#002F6C',
          900: '#001F48',
        },
      },
    },
  },
  plugins: [],
};
