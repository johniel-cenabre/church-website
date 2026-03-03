/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        church: {
          primary: '#2d5a3d',
          primaryDark: '#1e3d2a',
          muted: '#3d5248',
          bg: '#f0f5ed',
          light: '#f5f8f4',
          accent: '#4a7c59',
          accentLight: '#6b9b7a',
          surface: '#e5efe2',
          surfaceDark: '#b8ccb4',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-radial-button': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-dark': 'linear-gradient(180deg, var(--tw-gradient-stops))',
        'gradient-dark-diagonal': 'linear-gradient(165deg, var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(180deg, rgba(45,90,61,0.88) 0%, rgba(30,61,42,0.75) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
