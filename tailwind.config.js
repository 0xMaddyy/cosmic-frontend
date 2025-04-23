/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      filter: {
        'blur-3xl': 'blur(48px)',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.bg-blend-screen': {
          'mix-blend-mode': 'screen',
        },
      });
    },
  ],
};
