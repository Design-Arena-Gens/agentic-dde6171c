import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2d6a4f',
        secondary: '#b08968',
        accent: '#f6f0e1',
        dark: '#1b4332'
      },
      fontFamily: {
        sans: ['"Lato"', '"Open Sans"', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(rgba(27, 67, 50, 0.5), rgba(27, 67, 50, 0.5)), url('https://images.unsplash.com/photo-1528833484240-393d879eb14d?auto=format&fit=crop&w=1800&q=80')"
      }
    }
  },
  plugins: []
};

export default config;
