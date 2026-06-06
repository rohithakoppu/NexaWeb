import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:         '#F5F1ED',
        'cream-dark':  '#EDE8E2',
        taupe:         '#8B7D6B',
        beige:         '#E8DFD5',
        charcoal:      '#2C2C2C',
        'charcoal-light': '#3E3E3E',
        'rose-gold':   '#D4A574',
        'rose-dark':   '#C09458',
        burgundy:      '#5C3A3A',
        'burgundy-dark':'#3E2020',
        gold:          '#C9A961',
        'off-white':   '#FEFAF4',
        muted:         '#7A7A7A',
        'border-light':'rgba(139,125,107,0.2)',
      },
      fontFamily: {
        playfair:  ['var(--font-playfair)', 'Georgia', 'serif'],
        cormorant: ['var(--font-cormorant)', 'Georgia', 'serif'],
        inter:     ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-cream': 'linear-gradient(135deg, #F5F1ED 0%, #EDE8E2 100%)',
        'gradient-warm':  'linear-gradient(135deg, #E8DFD5 0%, #F5F1ED 100%)',
        'gradient-dark':  'linear-gradient(135deg, #5C3A3A 0%, #2C2C2C 100%)',
        'gradient-gold':  'linear-gradient(135deg, #D4A574 0%, #C9A961 100%)',
      },
      boxShadow: {
        'luxury':    '0 8px 40px rgba(44,44,44,0.06)',
        'luxury-md': '0 16px 60px rgba(44,44,44,0.10)',
        'luxury-lg': '0 24px 80px rgba(44,44,44,0.14)',
        'card':      '0 2px 20px rgba(139,125,107,0.08)',
        'card-hover':'0 12px 48px rgba(139,125,107,0.18)',
        'gold':      '0 0 30px rgba(212,165,116,0.25)',
      },
      letterSpacing: {
        'widest2': '0.2em',
        'widest3': '0.3em',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-up':     'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in':     'fade-in 0.5s ease forwards',
        shimmer:       'shimmer 2s linear infinite',
        float:         'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 1.5s infinite',
      },
    },
  },
  plugins: [],
}

export default config
