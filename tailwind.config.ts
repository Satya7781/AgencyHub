import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border:     'rgb(var(--border) / <alpha-value>)',
        background: 'rgb(var(--background) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        card:       'rgb(var(--card) / <alpha-value>)',
        muted:      'rgb(var(--muted) / <alpha-value>)',
        accent:     'rgb(var(--accent) / <alpha-value>)',

        /* ── Primary: Blue brand scale ── */
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',  /* Electric Blue  */
          600: '#2563eb',  /* Royal Blue     */
          700: '#1d4ed8',
          800: '#1e40af',  /* Deep Royal     */
          900: '#1e3a8a',
        },

        /* ── Secondary: Green accent scale ── */
        emerald: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',  /* Vivid Green    */
          600: '#16a34a',  /* Emerald        */
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      boxShadow: {
        soft:   '0 20px 80px rgba(30, 64, 175, 0.10)',
        blue:   '0 4px 24px rgba(37, 99, 235, 0.18)',
        green:  '0 4px 24px rgba(22, 163, 74, 0.15)',
        glow:   '0 0 40px rgba(59, 130, 246, 0.25)',
      },
      backgroundImage: {
        'hero-grid':    'radial-gradient(circle at 1px 1px, rgba(59,130,246,0.10) 1px, transparent 0)',
        'blue-gradient': 'linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
        'blue-green':    'linear-gradient(135deg, #1e40af 0%, #2563eb 40%, #10b981 80%, #22c55e 100%)',
        'card-shine':    'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 60%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        rise: {
          '0%':   { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        pulse_blue: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(59,130,246,0.4)' },
          '50%':      { boxShadow: '0 0 0 8px rgba(59,130,246,0)' },
        },
      },
      animation: {
        float:      'float 6s ease-in-out infinite',
        rise:       'rise 0.7s ease forwards',
        shimmer:    'shimmer 2s linear infinite',
        pulse_blue: 'pulse_blue 2s ease-in-out infinite',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      fontFamily: {
        sans:    ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
