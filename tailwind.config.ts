import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Existing brand colors
        primary: '#FF6B35',
        'primary-light': '#FF8C5A',
        'primary-dark': '#E55A2B',
        secondary: '#FFD23F',
        accent: '#00A896',
        'bg-main': '#FFF9F0',
        'bg-card': '#FFFFFF',
        'text-dark': '#2D3142',
        'text-muted': '#6B7280',

        // ⭐ NEW: System colors for UI components
        border: '#E5E7EB',      // Light gray for borders
        input: '#E5E7EB',       // Input field borders
        ring: '#FF6B35',        // Focus ring (brand primary)
        background: '#FFF9F0',  // Alias to bg-main
        foreground: '#2D3142',  // Alias to text-dark
      },
      fontFamily: {
        sans: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(0,0,0,0.08)',
        'medium': '0 8px 32px rgba(0,0,0,0.12)',
        'lift': '0 20px 40px rgba(0,0,0,0.15)',
        'primary': '0 4px 15px rgba(255, 107, 53, 0.3)',
        'primary-hover': '0 6px 25px rgba(255, 107, 53, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        'bounce': 'bounce 0.5s ease',
        'pulse': 'pulse 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(40px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          'from': { opacity: '0', transform: 'translateX(100px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
