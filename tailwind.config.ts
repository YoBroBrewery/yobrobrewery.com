import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#12100E',
          surface: '#1B1815',
          elevated: '#24201C',
          border: '#312B25',
        },
        cream: {
          DEFAULT: '#F6F1E7',
          soft: '#E4DCCE',
        },
        muted: {
          DEFAULT: '#B8AFA3',
          dark: '#8C8377',
        },
        brand: {
          red: '#F04C4B',
          'red-deep': '#C73332',
          gold: '#E2A03F',
          'gold-deep': '#C98A2B',
        },
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
