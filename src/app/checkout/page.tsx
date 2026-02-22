import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Checkout | Michelangelo's Pizzería",
    description: 'Completa tu pedido de forma segura.',
}

// Placeholder para Fase 3 — Wompi integration
export default function CheckoutPage() {
    return (
        <main className="min-h-screen bg-bg-main pt-24 pb-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-10">
                    <h1 className="font-display text-3xl md:text-4xl text-text-primary mb-3">
                        Confirma tu Pedido
                    </h1>
                    <div className="w-12 h-px bg-primary mx-auto" />
                </div>
                <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
                    <p className="font-body text-text-muted">
                        Integración Wompi — Fase 3 (Semanas 6–7)
                    </p>
                </div>
            </div>
        </main>
    )
}
