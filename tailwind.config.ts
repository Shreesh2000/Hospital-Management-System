import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        sidebar: 'var(--sidebar)',
        'sidebar-hover': 'var(--sidebar-hover)',
        ink: 'var(--ink)',
        whisper: 'var(--whisper)',
        line: 'var(--line)',
        signal: 'var(--signal)',
        'signal-muted': 'var(--signal-muted)',
        confirm: 'var(--confirm)',
        'confirm-muted': 'var(--confirm-muted)',
        caution: 'var(--caution)',
        'caution-muted': 'var(--caution-muted)',
        alert: 'var(--alert)',
        'alert-muted': 'var(--alert-muted)',
      },
      fontFamily: {
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'var(--font-noto)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-ibm-plex)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
      },
      spacing: {
        'target': 'var(--target-min)',
        'target-critical': 'var(--target-critical)',
      },
      keyframes: {
        'thread-breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        'thread-trace': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        'check-draw': {
          '0%': { strokeDashoffset: '20' },
          '100%': { strokeDashoffset: '0' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
      },
      animation: {
        'thread-breathe': 'thread-breathe 4s ease-in-out infinite',
        'thread-trace': 'thread-trace 2s linear infinite',
        'check-draw': 'check-draw 200ms ease forwards',
        'fade-in': 'fade-in 200ms ease forwards',
        'fade-out': 'fade-out 200ms ease forwards',
      },
    },
  },
  plugins: [],
};

export default config;
