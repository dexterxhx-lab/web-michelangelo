import type { Metadata } from 'next'
import { Playfair_Display, Lora, Montserrat } from 'next/font/google'
import '@/styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import { CartDrawer } from '@/components/cart/CartDrawer'

/**
 * Luxury Italian Dark — Tipografía editorial
 * Skill: frontend-design — Playfair Display (títulos) + Lora (cuerpo)
 * NUNCA Inter/Roboto como fuente display.
 */
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600'],
})

// Legacy fallback — página principal sigue usando Montserrat
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: "Michelangelo's — Pizzería Italiana · Cartagena",
    template: "%s | Michelangelo's Pizzería",
  },
  description:
    'Las mejores pizzas artesanales, pastas frescas y parrilla en Cartagena de Indias. Domicilios: 320 573 85 88.',
  keywords: 'pizza cartagena, pizzeria cartagena, comida italiana cartagena, michelangelo, domicilios, pasta, lasaña',
  authors: [{ name: "Michelangelo's Cartagena" }],
  openGraph: {
    title: "Michelangelo's — Pizzería Italiana · Cartagena",
    description: 'Sabor auténtico italiano en el corazón de Cartagena',
    type: 'website',
    locale: 'es_CO',
    siteName: "Michelangelo's",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Michelangelo's Cartagena",
    description: 'Las mejores pizzas artesanales de Cartagena',
  },
  icons: {
    icon: '/images/logo-processed.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${playfairDisplay.variable} ${lora.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg-main text-text-primary antialiased">
        {/* Global navigation — Zustand-aware */}
        <Navbar />

        {/* Cart Drawer — mounted globally, state driven by useCartStore */}
        <CartDrawer />

        {/* Page content — offset for sidebar on desktop */}
        <div className="md:pl-[72px]">
          {children}
        </div>
      </body>
    </html>
  )
}
