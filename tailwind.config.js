/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // LIGHT THEME. Bone is dominant; forest is now ink, used as a surface only
        // for the footer. Every pairing below is contrast-checked — see BUILD-GUIDE.md.
        bg: '#F5F2EA',
        'bg-elevated': '#FFFDF8',
        'bg-dark': '#0F1614',
        ink: '#0F1614',
        'ink-inverse': '#F5F2EA',
        'ink-muted': '#5A625C',
        'ink-soft': '#656C67',

        // Copper #C87F4C is only 2.85:1 on bone — decorative use only (fills,
        // brackets, icon strokes). All accent TEXT on light uses accent-ink.
        accent: '#C87F4C',
        'accent-ink': '#7A4826',
        'accent-glow': '#E5A374',
        'accent-deep': '#A8663A',

        hairline: '#DDD8CC',
        'hairline-dark': '#2A312D',
      },
      fontFamily: {
        display: ['Space Grotesk', 'Neue Haas Grotesk Display', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        display: '-0.03em',
        'display-tight': '-0.04em',
      },
      maxWidth: {
        measure: '70ch',
      },
      borderRadius: {
        md: '4px',
      },
    },
  },
  plugins: [],
};
