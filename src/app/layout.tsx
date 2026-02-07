import type { Metadata } from 'next';
import { Montserrat, Inter, Oswald } from 'next/font/google';
import '@/styles/globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: "Michelangelo's Cartagena - Pizzas Artesanales y Cocina Italiana",
  description: 'Las mejores pizzas artesanales, pastas frescas, lasañas y parrilla en Cartagena de Indias. Domicilios al 320 573 85 88. Cra. 3 #47-10.',
  keywords: 'pizza cartagena, pizzeria cartagena, comida italiana cartagena, michelangelo cartagena, domicilios cartagena, pasta cartagena, lasaña cartagena',
  authors: [{ name: "Michelangelo's Cartagena" }],
  openGraph: {
    title: "Michelangelo's - Pizzas Artesanales en Cartagena",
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
  }
};

import Preloader from '@/components/ui/Preloader';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Preloader />
          {children}
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
