import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "¡Pedido Confirmado! | Michelangelo's",
    description: 'Tu pedido ha sido confirmado. Te notificaremos por WhatsApp.',
}

export default function CheckoutSuccessPage() {
    return (
        <main className="min-h-screen bg-bg-main flex items-center justify-center p-6">
            <div className="text-center max-w-md">
                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30
                        flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                </div>
                <h1 className="font-display text-3xl text-text-primary mb-3">¡Pedido Confirmado!</h1>
                <p className="font-body text-text-muted mb-6">
                    Recibirás una confirmación por WhatsApp en breve.
                </p>
                {/* Fase 4: redirect automático a WhatsApp con session_id */}
                <a href="/menu"
                    className="inline-block px-8 py-3 bg-primary text-bg-main font-body font-semibold rounded-xl
                     hover:bg-primary-light transition-colors duration-200 cursor-pointer">
                    Volver al Menú
                </a>
            </div>
        </main>
    )
}
