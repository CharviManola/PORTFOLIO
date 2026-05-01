import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#050714',
        ink: '#e7edf7',
        sky: '#8fb4ff',
        aqua: '#6de0ff',
        indigo: '#5c6ef8',
        cobalt: '#2f4fff',
        glass: 'rgba(16, 24, 48, 0.72)'
      },
      boxShadow: {
        glow: '0 0 60px rgba(91, 121, 255, 0.14)',
        soft: '0 30px 90px rgba(0, 0, 0, 0.24)'
      },
      backgroundImage: {
        'hero-grid': 'radial-gradient(circle at top left, rgba(94, 110, 255, 0.28), transparent 24%), radial-gradient(circle at 80% 10%, rgba(32, 139, 255, 0.18), transparent 18%), radial-gradient(circle at 50% 100%, rgba(73, 172, 255, 0.12), transparent 25%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '0.35' }
        }
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        glowPulse: 'glowPulse 3.6s ease-in-out infinite'
      }
    }
  },
  plugins: []
} satisfies Config;
