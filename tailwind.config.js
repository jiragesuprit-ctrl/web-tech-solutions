/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#05070f',
          900: '#0a0f1e',
          800: '#101830',
          700: '#1a2545',
          600: '#26355e',
        },
        accent: {
          blue: '#38bdf8',
          violet: '#8b5cf6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        devanagari: ['"Tiro Devanagari Sanskrit"', 'serif'],
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(56,189,248,0.18), transparent), radial-gradient(ellipse 60% 50% at 80% 40%, rgba(139,92,246,0.12), transparent)',
      },
    },
  },
  plugins: [],
};
