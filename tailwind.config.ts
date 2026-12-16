import type { Config } from 'tailwindcss';

export default <Partial<Config>>{
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        'coastal-sage': '#C8D8D0',
        'soft-mist': '#E3E9E2',
        'warm-sand': '#EDEBE2',
        'soft-ivory': '#F0F2EC',
        'deep-teal': '#286B65',
        'forest-ink': '#173D3B',
        white: '#F0F2EC',
        primary: {
          DEFAULT: '#286B65',
          50: '#E3E9E2',
          100: '#C8D8D0',
          200: '#BED4CC',
          300: '#9EBDB3',
          400: '#6D958C',
          500: '#286B65',
          600: '#225C57',
          700: '#1B4A46',
          800: '#173D3B',
          900: '#102A29',
        },
        teal: {
          DEFAULT: '#286B65',
          deep: '#173D3B',
          light: '#C8D8D0',
        },
        sky: {
          DEFAULT: '#63C7E8',
          light: '#A5DDF1',
          dark: '#3FB0D6',
        },
        sand: {
          DEFAULT: '#EDEBE2',
          light: '#F0F2EC',
          dark: '#C8D8D0',
        },
        coral: {
          DEFAULT: '#E4A365',
          light: '#ECC59B',
          dark: '#C98545',
        },
        success: {
          DEFAULT: '#15803D',
          light: '#DCFCE7',
          dark: '#166534',
        },
        danger: {
          DEFAULT: '#B42318',
          light: '#FEE2E2',
          dark: '#991B1B',
        },
        warning: {
          DEFAULT: '#92400E',
          light: '#FEF3C7',
          dark: '#78350F',
        },
        page: '#E3E9E2',
        ink: '#173D3B',
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(16, 62, 82, 0.08), 0 1px 2px rgba(16, 62, 82, 0.04)',
        panel: '0 10px 30px rgba(16, 62, 82, 0.15), 0 2px 8px rgba(16, 62, 82, 0.08)',
        lift: '0 12px 32px rgba(16, 62, 82, 0.18)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      maxWidth: {
        container: '1200px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};
