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
        // ── LEGACY brand colors (keep for backward compat) ──────────────────
        'primary-legacy': '#E65100',
        'primary-hover': '#FF6F00',
        secondary: '#C68E5F',
        'bg-dark': '#000000',
        'text-main': '#F5F5F5',
        'text-body': '#B0B0B0',
        input: '#2C2C2C',
        ring: '#C8973A',
        background: '#0A0A0A',
        foreground: '#F5F0E8',

        // ── LUXURY ITALIAN DARK — Sistema Antigravity (Fase 1+) ─────────────
        // Skill: frontend-design — "Luxury Italian Dark"
        // Dirección: trattoria de lujo, no fast-food. NUNCA Inter/purple gradients.
        primary: '#C8973A',          // Oro cálido (CTA, highlights)
        'primary-light': '#E8BC6E',  // Oro hover
        accent: '#8B1A1A',           // Rojo Barolo (badges, urgencia)
        'accent-light': '#B22222',   // Barolo hover

        // Backgrounds — negro profundo estratificado
        'bg-main': '#0A0A0A',        // Negro profundo (body)
        'bg-card': '#141414',        // Tarjetas
        'bg-elevated': '#1C1C1C',    // Modales, drawers

        // Text — crema italiana
        'text-primary': '#F5F0E8',   // Crema (títulos)
        'text-muted': '#8A8278',     // Subtítulos, placeholders

        // Border
        border: '#2A2520',           // Líneas sutiles, warm-tinted
      },
      fontFamily: {
        // Legacy
        sans: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
        // Luxury Italian Dark — skill: frontend-design (tipografía editorial)
        display: ['"Playfair Display"', 'Georgia', 'serif'],  // Titulares
        body: ['Lora', 'Georgia', 'serif'],                    // Cuerpo
        mono: ['"JetBrains Mono"', 'Menlo', 'monospace'],     // Precios/código
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(0,0,0,0.08)',
        'medium': '0 8px 32px rgba(0,0,0,0.12)',
        'lift': '0 20px 40px rgba(0,0,0,0.15)',
        // Legacy
        'primary-shadow': '0 4px 15px rgba(255, 107, 53, 0.3)',
        'glow-orange': '0 0 20px rgba(230, 81, 0, 0.5)',
        // Luxury Italian Dark
        'gold-glow': '0 0 30px rgba(200, 151, 58, 0.15)',
        'gold-glow-strong': '0 0 40px rgba(200, 151, 58, 0.3)',
      },
      animation: {
        // Legacy
        'fade-in': 'fadeIn 0.3s ease',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
        // Luxury Italian Dark — Antigravity 60fps
        'fade-up': 'fadeUp 0.5s ease forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(100px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        // New
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to: { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar')({ nocompatible: true }),
  ],
}

export default config
