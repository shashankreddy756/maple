/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1F3D2B', 700: '#2A5039', 900: '#14281C' },
        sage: { DEFAULT: '#8FA98A', 200: '#C9D6C6', 100: '#E3EBE1' },
        cream: { DEFAULT: '#F6F1E7', 200: '#EDE5D3' },
        terracotta: { DEFAULT: '#C8643B', 600: '#B0552F' },
        ink: '#1E1E1E',
        // theme-aware tokens driven by CSS variables (see index.css)
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        brand: 'rgb(var(--brand) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'fluid-hero': ['clamp(2.75rem, 7.5vw, 6.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'fluid-h2': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.015em' }],
        'fluid-h3': ['clamp(1.35rem, 2vw, 1.75rem)', { lineHeight: '1.2' }],
        'fluid-lead': ['clamp(1.05rem, 1.4vw, 1.3rem)', { lineHeight: '1.6' }],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        soft: '0 10px 40px -12px rgb(31 61 43 / 0.25)',
        lift: '0 24px 60px -20px rgb(31 61 43 / 0.45)',
        glow: '0 0 40px rgb(143 169 138 / 0.35)',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-18px) rotate(6deg)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(1.8)', opacity: '0' } },
        shake: { '0%,100%': { transform: 'translateX(0)' }, '25%': { transform: 'translateX(-6px)' }, '75%': { transform: 'translateX(6px)' } },
        fall: { '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' }, '100%': { transform: 'translateY(110vh) rotate(540deg)', opacity: '0' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        sway: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.4,0,0.2,1) infinite',
        shake: 'shake 0.4s ease-in-out',
        fall: 'fall 3s ease-in forwards',
        shimmer: 'shimmer 1.6s infinite',
        sway: 'sway 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
