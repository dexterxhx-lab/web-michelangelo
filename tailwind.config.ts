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
        // New Official Brand Colors
        primary: '#E65100',      // Naranja Brasa (Botones/CTA)
        'primary-hover': '#FF6F00', // Naranja más brillante para hover
        secondary: '#C68E5F',    // Cobre Metálico (Bordes/Slogan)
        accent: '#8C1818',       // Rojo Carmesí (Detalles/Sombras)

        // Backgrounds
        'bg-main': '#1A1A1A',    // Negro Grafito Mate (Body)
        'bg-card': '#2C2C2C',    // Gris Acero Oscuro (Tarjetas/Menú)
        'bg-dark': '#000000',    // Negro puro (Sidebar/Overlay)

        // Text
        'text-main': '#F5F5F5',  // Blanco Humo (Títulos)
        'text-body': '#B0B0B0',  // Gris Platino (Párrafos)
        'text-muted': '#6B7280', // Elementos deshabilitados

        // System aliases (mapped to new palette)
        border: '#404040',       // Darker border for dark mode
        input: '#2C2C2C',        // Input background matching cards
        ring: '#E65100',         // Focus ring matches primary
        background: '#1A1A1A',   // Main background
        foreground: '#F5F5F5',   // Main text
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
        'glow-orange': '0 0 20px rgba(230, 81, 0, 0.5)', // New Ember Glow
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
  plugins: [
    require('tailwind-scrollbar')({ nocompatible: true }),
  ],
}

export default config
