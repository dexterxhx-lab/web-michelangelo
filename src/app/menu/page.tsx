import { Suspense } from 'react'
import type { Metadata } from 'next'
import { MenuGrid } from '@/components/products/MenuGrid'
import { MenuGridSkeleton } from '@/components/products/MenuGridSkeleton'

export const metadata: Metadata = {
    title: "Menú | Michelangelo's Pizzería",
    description: 'Descubre nuestras pizzas artesanales, pastas y más. Ingredientes frescos, sabor italiano auténtico.',
}

export default function MenuPage() {
    return (
        <main className="min-h-screen bg-bg-main pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-up">
                    <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-4">
                        Nuestro Menú
                    </h1>
                    <p className="font-body text-text-muted text-lg max-w-xl mx-auto">
                        Elaborado con ingredientes frescos seleccionados diariamente
                    </p>
                    <div className="w-16 h-px bg-primary mx-auto mt-4" />
                </div>

                {/* Products Grid with Suspense boundary */}
                <Suspense fallback={<MenuGridSkeleton />}>
                    <MenuGrid />
                </Suspense>
            </div>
        </main>
    )
}
