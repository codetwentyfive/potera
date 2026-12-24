import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Taken from the logo: sky fill, navy outline; yellow is the existing accent.
        brand: {
          sky: '#45b0e5',
          deep: '#17709f',
          tint: '#eef7fc',
          navy: '#091c44',
          yellow: '#f7dc16',
        },
      },
      fontFamily: {
        sans: ['var(--font-opensans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
