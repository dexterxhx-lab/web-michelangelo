import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Colores Base de Marca
        carbon: { DEFAULT: '#0D0D0F', light: '#23262B' }, // Negro Carbón & Gris Carbón
        gold: { DEFAULT: '#D4A45B', light: '#FFD27A' },   // Oro Michelangelo & Oro Brillante
        fire: { orange: '#F26A2E', red: '#D94A2B', accent: '#E5533D' }, // Secundaria (Fuego)

        // Semánticas Globales para UI/UX de la App
        primary: {
          DEFAULT: '#D4A45B', // Uso: Contornos, tipografía principal
          light: '#FFD27A',   // Uso: Brillos, glow
        },
        accent: {
          DEFAULT: '#E5533D', // Rojo Marca (PIZZAS) - llamadas de atención
          fire: '#F26A2E',    // Naranja Fuego
          lava: '#D94A2B'     // Rojo Lava
        },
        bg: {
          main: '#0D0D0F',      // 60% Uso: Fondo principal, Negro Carbón
          dark: '#000000',      // Ultra dark for absolute contrasts
          card: '#16161A',      // Superficie secundaria (derivado intermedio)
          elevated: '#23262B',  // Gris Carbón
        },
        text: {
          primary: '#FFFFFF',
          muted: '#A1A1AA',
        },
        border: '#23262B',      // Gris Carbón
      },
      backgroundImage: {
        'gradient-fuego': 'linear-gradient(to right, #FFD27A, #F26A2E, #D94A2B)',
        'gradient-oro': 'linear-gradient(to right, #FFD27A, #D4A45B)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 164, 91, 0.4)',
        'fire-glow': '0 0 30px rgba(242, 106, 46, 0.5)',
      }
    },
  },
  plugins: [],
};
export default config;
