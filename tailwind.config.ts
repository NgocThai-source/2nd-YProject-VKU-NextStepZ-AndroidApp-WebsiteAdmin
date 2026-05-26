/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0A0E1A',
          surface: '#111827',
          'surface-variant': '#1A2035',
          card: '#161B2E',
        },
        glass: {
          bg: 'rgba(26, 255, 255, 0.06)',
          border: 'rgba(255, 255, 255, 0.12)',
        },
        gradient: {
          start: '#1E88E5',
          mid: '#7C4DFF',
          end: '#E040FB',
        },
        text: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          tertiary: '#64748B',
        },
        status: {
          success: '#10B981',
          error: '#EF4444',
          warning: '#F59E0B',
          info: '#3B82F6',
        },
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #1E88E5, #7C4DFF, #E040FB)',
        'gradient-brand-r': 'linear-gradient(135deg, #E040FB, #7C4DFF, #1E88E5)',
        'gradient-success': 'linear-gradient(135deg, #10B981, #059669)',
        'gradient-error': 'linear-gradient(135deg, #EF4444, #DC2626)',
        'gradient-warning': 'linear-gradient(135deg, #F59E0B, #D97706)',
        'gradient-info': 'linear-gradient(135deg, #3B82F6, #2563EB)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-sm': '0 4px 16px 0 rgba(0, 0, 0, 0.25)',
        'gradient': '0 8px 32px 0 rgba(124, 77, 255, 0.3)',
        'gradient-lg': '0 16px 48px 0 rgba(124, 77, 255, 0.35)',
      },
      backdropBlur: {
        glass: '20px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite reverse',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      borderRadius: {
        'glass': '16px',
        'glass-lg': '24px',
      },
    },
  },
  plugins: [],
}
