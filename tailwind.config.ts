import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { cream: '#f6f1e7', ink: '#29251f', terracotta: '#bb543a', moss: '#4e634a', honey: '#eac78f' },
      fontFamily: { sans: ['Arial', 'sans-serif'], serif: ['Georgia', 'serif'] }
    }
  },
  plugins: []
} satisfies Config;
