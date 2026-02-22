'use client'

/**
 * /checkout/success — Página de Confirmación
 *
 * Skill: frontend-design — Luxury Italian Dark, momento de celebración
 * Flujo: Wompi redirige aquí → mostrar confirmación → botón WhatsApp
 *
 * Fase 4: Agregar session_id tracking + YCloud notification
 */

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, MessageCircle, Home, Clock } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '573205738588'

export default function CheckoutSuccessPage() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const orderId = searchParams.get('order_id')
    const clearCart = useCartStore((s) => s.clearCart)
    const [countdown, setCountdown] = useState(10)

    useEffect(() => {
        // Asegurar que el carrito se limpie
        clearCart()
    }, [clearCart])

    // Countdown para auto-redirect a WhatsApp
    useEffect(() => {
        if (countdown <= 0) {
            openWhatsApp()
            return
        }
        const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
        return () => clearTimeout(timer)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [countdown])

    const openWhatsApp = () => {
        const orderRef = orderId ? orderId.slice(0, 8).toUpperCase() : 'N/A'
        const message = `¡Hola! Acabo de realizar un pedido en Michelangelo's.
Referencia: #${orderRef}

¿Pueden confirmarme el tiempo de entrega?`
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')
    }

    return (
        <div className="min-h-screen bg-bg-main flex items-center justify-center px-4 pt-20 md:pt-0">
            <div className="max-w-md w-full text-center">
                {/* Success Icon */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
                    className="w-24 h-24 mx-auto mb-8 rounded-full bg-primary/10 border-2 border-primary/30
                     flex items-center justify-center"
                >
                    <CheckCircle className="w-12 h-12 text-primary" />
                </motion.div>

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8"
                >
                    <p className="font-mono text-xs text-primary tracking-[0.25em] uppercase mb-3">
                        ¡Pedido confirmado!
                    </p>
                    <h1 className="font-display text-4xl md:text-5xl text-text-primary mb-4">
                        Grazie Mille
                    </h1>
                    <p className="font-body text-text-muted leading-relaxed">
                        Tu pago fue procesado exitosamente.
                        Nuestro equipo está preparando tu pedido.
                    </p>

                    {orderId && (
                        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-bg-card border border-border rounded-xl">
                            <span className="font-body text-sm text-text-muted">Ref.</span>
                            <span className="font-mono text-sm text-primary font-bold">
                                #{orderId.slice(0, 8).toUpperCase()}
                            </span>
                        </div>
                    )}
                </motion.div>

                {/* Estimated time */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                    className="flex items-center justify-center gap-2 mb-8 text-text-muted"
                >
                    <Clock className="w-4 h-4 text-primary/70" />
                    <p className="font-body text-sm">
                        Tiempo estimado de entrega: <span className="text-text-primary font-semibold">30–45 minutos</span>
                    </p>
                </motion.div>

                {/* CTA — WhatsApp */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="space-y-3"
                >
                    <button
                        onClick={openWhatsApp}
                        className="w-full flex items-center justify-center gap-3 py-4 bg-green-600 text-white
                       font-body font-semibold text-base rounded-xl cursor-pointer
                       hover:bg-green-500 transition-colors duration-200"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Abrir WhatsApp
                        <span className="font-mono text-sm opacity-75">({countdown}s)</span>
                    </button>

                    <button
                        onClick={() => router.push('/menu')}
                        className="w-full flex items-center justify-center gap-3 py-3 border border-border
                       text-text-muted font-body text-sm rounded-xl cursor-pointer
                       hover:border-primary/50 hover:text-text-primary transition-colors duration-200"
                    >
                        <Home className="w-4 h-4" />
                        Volver al Menú
                    </button>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="mt-8 font-body text-xs text-text-muted"
                >
                    Redirigiendo a WhatsApp automáticamente...
                </motion.p>
            </div>
        </div>
    )
}
