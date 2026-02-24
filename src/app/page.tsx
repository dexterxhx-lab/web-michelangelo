import { Suspense } from 'react';
import Hero from '@/components/layout/Hero';
import { MenuGrid } from '@/components/products/MenuGrid';
import { MenuGridSkeleton } from '@/components/products/MenuGridSkeleton';
import { MenuHorizontalSSR } from '@/components/products/MenuHorizontalSSR';

// ISR — Next.js 15: revalida el inventario cada 5 min (RSC First)
export const revalidate = 300;

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams;

  return (
    <div className="w-full flex flex-col min-h-screen bg-bg-main">
      {/* ─── Hero Section (Premium UI) ─── */}
      <Hero />

      {/* ─── Menu Section ─── */}
      <div className="w-full flex flex-col bg-bg-main">
        {/* Filtro de categorías — client component (estado en URL) */}
        <MenuHorizontalSSR />

        {/* Grid con Suspense — Streaming: skeleton mientras FUDO responde */}
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
          <Suspense fallback={<MenuGridSkeleton />} key={category}>
            <MenuGrid category={category} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
