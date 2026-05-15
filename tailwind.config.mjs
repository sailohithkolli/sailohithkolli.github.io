/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Deep navy palette inspired by classic SDE portfolios
        navy: {
          900: '#0a192f', // deepest background
          800: '#0f2440',
          700: '#172a45', // card background
          600: '#1f3556',
          500: '#2a4365',
        },
        slate: {
          // Tailwind slate is fine, but we provide named accents
          accent: '#ccd6f6',  // brightest text (headlines)
          primary: '#a8b2d1', // primary body text
          muted: '#8892b0',   // secondary text
        },
        accent: {
          DEFAULT: '#64ffda', // signature cyan
          dim: '#64ffda1a',   // 10% opacity for hover bgs
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px -6px rgba(100, 255, 218, 0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        'fade-in': 'fadeIn 0.9s ease-out both',
        blink: 'blink 1.1s steps(2, start) infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
