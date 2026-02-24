import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import { ClientProviders } from '@/components/layout/ClientProviders';

export const metadata: Metadata = {
  title: "Michelangelo's Pizzería",
  description: 'Fuego, técnica y sabor auténtico en cada pizza artesanal.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-bg-main text-text-primary min-h-screen antialiased">
        {/* ─── Navegación lateral / top (v2 Zustand + sidebar GPU) ─── */}
        <Navbar />

        {/* ─── Contenido principal ─── */}
        <main className="pt-16 md:pt-0 md:pl-[72px] flex flex-col min-h-[100dvh]">
          {children}
        </main>

        {/* ─── UI de Cliente (CartDrawer, ChatBot) ─── */}
        <ClientProviders />
      </body>
    </html>
  );
}
