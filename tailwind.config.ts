import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F4EC', espresso: '#30251F', coffee: '#654735', terracotta: '#B96848',
        sage: '#89917A', beige: '#EDE4D7', paper: '#FFFCF7',
      },
      fontFamily: { sans: ['var(--font-sans)'], serif: ['var(--font-serif)'] },
    },
  },
  plugins: [],
};
export default config;
