/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FDFCF8',
        foreground: '#2C2C24',
        primary: '#5D7052',
        'primary-foreground': '#F3F4F1',
        secondary: '#C18C5D',
        'secondary-foreground': '#FFFFFF',
        accent: '#E6DCCD',
        'accent-foreground': '#4A4A40',
        muted: '#F0EBE5',
        'muted-foreground': '#78786C',
        border: '#DED8CF',
      },
      fontFamily: {
        heading: ['Fraunces', 'serif'],
        body: ['Nunito', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(93, 112, 82, 0.15)',
        float: '0 10px 40px -10px rgba(193, 140, 93, 0.2)',
        'float-lg': '0 20px 40px -10px rgba(93, 112, 82, 0.15)',
      },
    },
  },
  plugins: [],
}
