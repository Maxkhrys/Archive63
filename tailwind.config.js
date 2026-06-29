import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('tailwindcss').Config} */
export default {
  // Absolute content globs so scanning works regardless of the cwd the dev
  // server is launched from.
  content: [
    path.join(dir, 'index.html'),
    path.join(dir, 'src/**/*.{js,jsx}'),
  ],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        surface: '#0D0D0D',
        raised: '#141414',
        primary: '#FFFFFF',
        muted: '#888888',
        dim: '#444444',
        'accent-green': '#7BA05B',
        'accent-green-muted': '#4A6B36',
        'border-subtle': '#1F1F1F',
        'border-accent': '#7BA05B',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      letterSpacing: {
        wider2: '0.2em',
        widest2: '0.35em',
      },
      maxWidth: {
        edge: '1600px',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
