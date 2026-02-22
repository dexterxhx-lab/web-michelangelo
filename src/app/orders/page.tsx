import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Mis Pedidos | Michelangelo's",
    description: 'Consulta el estado de tus pedidos.',
}

export default function OrdersPage() {
    return (
        <main className="min-h-screen bg-bg-main pt-24 pb-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-10">
                    <h1 className="font-display text-3xl text-text-primary mb-3">Mis Pedidos</h1>
                    <div className="w-12 h-px bg-primary mx-auto" />
                </div>
                <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
                    <p className="font-body text-text-muted">
                        Historial de pedidos — Fase 3
                    </p>
                </div>
            </div>
        </main>
    )
}
