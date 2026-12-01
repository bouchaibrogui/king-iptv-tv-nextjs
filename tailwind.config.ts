import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Premium orange theme for King IPTV.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff7ed',
        brand: { DEFAULT: '#ffa51f', light: '#ffc93c', dark: '#e07b00' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
        royal: { DEFAULT: '#4c1d95', light: '#7c3aed', pale: '#ede9fe', dark: '#2e1065' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
