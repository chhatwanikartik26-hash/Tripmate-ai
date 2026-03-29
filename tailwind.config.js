/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Coastal terracotta palette
        primary: {
          50: '#eef8fd',
          100: '#d9f0fb',
          200: '#b9e4f7',
          300: '#8ed3ef',
          400: '#5bbde4',
          500: '#2FA4D7',
          600: '#2589b8',
          700: '#1f6f97',
          800: '#1d5b78',
          900: '#1d4d64',
        },
        secondary: {
          50: '#fdf2eb',
          100: '#fbe3d4',
          200: '#f7caab',
          300: '#f2ab7a',
          400: '#eb8952',
          500: '#E76F2E',
          600: '#cf5c20',
          700: '#ac491b',
          800: '#8a3c1b',
          900: '#6f3219',
        },
        accent: {
          50: '#f6f0ed',
          100: '#ece0d8',
          200: '#d9c2b2',
          300: '#c09d84',
          400: '#a5765c',
          500: '#81533a',
          600: '#6b4331',
          700: '#59392a',
          800: '#4a3025',
          900: '#3E2C23',
        },
        neutral: {
          50: '#fcf8f1',
          100: '#F5E9D8',
          200: '#ead7bd',
          300: '#ddc29c',
          400: '#c59f73',
          500: '#9f7b57',
          600: '#7e5f43',
          700: '#634b36',
          800: '#4d3a2d',
          900: '#3E2C23',
        },
        brand: {
          50: '#eef8fd',
          100: '#d9f0fb',
          200: '#b9e4f7',
          300: '#8ed3ef',
          400: '#5bbde4',
          500: '#2FA4D7',
          600: '#2589b8',
          700: '#1f6f97',
          800: '#1d5b78',
          900: '#1d4d64',
        },
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
        sm: '0 1px 3px 0 rgba(15, 23, 42, 0.1), 0 1px 2px -1px rgba(15, 23, 42, 0.1)',
        soft: '0 10px 30px -12px rgba(15, 23, 42, 0.25)',
        clean: '0 4px 12px rgba(15, 23, 42, 0.08)',
        clay: '0 8px 24px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
        glow: '0 24px 60px -24px rgba(79, 70, 229, 0.45)',
        'glass-sm': '0 8px 32px rgba(15, 23, 42, 0.1)',
        'glass-lg': '0 20px 60px rgba(15, 23, 42, 0.15)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 0% 0%, rgba(79, 70, 229, 0.15), transparent 40%), radial-gradient(circle at 100% 100%, rgba(14, 165, 233, 0.1), transparent 45%), linear-gradient(180deg, rgba(240, 244, 255, 1) 0%, rgba(248, 250, 252, 1) 100%)',
        'gradient-to-br':
          'linear-gradient(135deg, rgba(79, 70, 229, 0.8) 0%, rgba(14, 165, 233, 0.6) 100%)',
        'gradient-subtle':
          'linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(14, 165, 233, 0.03) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 5s ease-in-out infinite',
        'float-delayed': 'float 4.8s ease-in-out infinite 0.2s',
        'fade-in': 'fade-in 300ms ease-out',
        'slide-up': 'slide-up 400ms ease-out',
        'slide-down': 'slide-down 400ms ease-out',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
      transitionDuration: {
        250: '250ms',
      },
    },
  },
  plugins: [],
}

