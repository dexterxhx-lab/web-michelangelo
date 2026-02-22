'use client'

/**
 * /checkout — Página de Checkout
 *
 * Skill: frontend-design — Luxury Italian Dark, formulario editorial
 * Skill: ui-ux-pro-max — labels above inputs, field validation feedback,
 *        cursor-pointer, contrast ≥4.5:1, mobile-first
 *
 * Flujo:
 * 1. Muestra resumen de carrito (Zustand)
 * 2. Formulario de datos del cliente
 * 3. → createOrder Server Action → redirect a Wompi
 */

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, MapPin, Phone, User, Mail, FileText, ArrowRight, Loader2, AlertCircle, CheckCircle } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'
import { createOrder } from './actions'

interface CheckoutFormData {
    name: string
    phone: string
    email: string
    address: string
    notes: string
}

export default function CheckoutPage() {
    const router = useRouter()
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)

    const items = useCartStore((s) => s.items)
    const getTotal = useCartStore((s) => s.getTotal)
    const clearCart = useCartStore((s) => s.clearCart)

    const total = getTotal()
    const DELIVERY_FEE = 5_000

    const [form, setForm] = useState<CheckoutFormData>({
        name: '', phone: '', email: '', address: '', notes: ''
    })

    const updateField = (field: keyof CheckoutFormData) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setForm((prev) => ({ ...prev, [field]: e.target.value }))

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        startTransition(async () => {
            const result = await createOrder(
                items.map((item) => ({
                    fudo_product_id: item.fudo_product_id ?? item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    size: item.size,
                    image: item.image,
                })),
                {
                    name: form.name,
                    phone: form.phone,
                    email: form.email || undefined,
                    address: form.address,
                    notes: form.notes || undefined,
                }
            )

            if (!result.success || !result.paymentUrl) {
                setError(result.error ?? 'Error al procesar el pedido')
                return
            }

            // Si el pago es exitoso, limpiar carrito y redirigir a Wompi
            clearCart()
            window.location.href = result.paymentUrl
        })
    }

    const formattedTotal = (total + DELIVERY_FEE).toLocaleString('es-CO', {
        style: 'currency', currency: 'COP', minimumFractionDigits: 0,
    })

    // ─── Carrito vacío ──────────────────────────────────────
    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-bg-main flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-sm"
                >
                    <div className="w-20 h-20 mx-auto rounded-full bg-bg-card border border-border flex items-center justify-center mb-6">
                        <ShoppingBag className="w-10 h-10 text-text-muted/40" />
                    </div>
                    <h1 className="font-display text-3xl text-text-primary mb-3">Carrito vacío</h1>
                    <p className="font-body text-text-muted mb-8">
                        Agrega algunas pizzas antes de continuar
                    </p>
                    <button
                        onClick={() => router.push('/menu')}
                        className="px-8 py-3 bg-primary text-bg-main font-body font-semibold rounded-xl
                       cursor-pointer hover:bg-primary-light transition-colors"
                    >
                        Ver Menú
                    </button>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-bg-main pt-20 md:pt-8 pb-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10"
                >
                    <p className="font-mono text-xs text-primary tracking-[0.2em] uppercase mb-2">
                        Paso final
                    </p>
                    <h1 className="font-display text-4xl md:text-5xl text-text-primary">
                        Tu Pedido
                    </h1>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* ─── Formulario ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <h2 className="font-display text-xl text-text-primary mb-6">
                                Datos de entrega
                            </h2>

                            {/* Name */}
                            <div className="space-y-1.5">
                                <label htmlFor="checkout-name" className="flex items-center gap-2 font-body text-sm text-text-muted">
                                    <User className="w-3.5 h-3.5" /> Nombre completo *
                                </label>
                                <input
                                    id="checkout-name"
                                    type="text"
                                    value={form.name}
                                    onChange={updateField('name')}
                                    required
                                    placeholder="Tu nombre"
                                    className="w-full bg-bg-card border border-border text-text-primary placeholder:text-text-muted
                             font-body px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                             focus:border-primary/50 transition-colors"
                                />
                            </div>

                            {/* Phone */}
                            <div className="space-y-1.5">
                                <label htmlFor="checkout-phone" className="flex items-center gap-2 font-body text-sm text-text-muted">
                                    <Phone className="w-3.5 h-3.5" /> WhatsApp / Teléfono *
                                </label>
                                <input
                                    id="checkout-phone"
                                    type="tel"
                                    value={form.phone}
                                    onChange={updateField('phone')}
                                    required
                                    placeholder="+57 300 000 0000"
                                    className="w-full bg-bg-card border border-border text-text-primary placeholder:text-text-muted
                             font-body px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                             focus:border-primary/50 transition-colors"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-1.5">
                                <label htmlFor="checkout-email" className="flex items-center gap-2 font-body text-sm text-text-muted">
                                    <Mail className="w-3.5 h-3.5" /> Email (opcional)
                                </label>
                                <input
                                    id="checkout-email"
                                    type="email"
                                    value={form.email}
                                    onChange={updateField('email')}
                                    placeholder="tu@email.com"
                                    className="w-full bg-bg-card border border-border text-text-primary placeholder:text-text-muted
                             font-body px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                             focus:border-primary/50 transition-colors"
                                />
                            </div>

                            {/* Address */}
                            <div className="space-y-1.5">
                                <label htmlFor="checkout-address" className="flex items-center gap-2 font-body text-sm text-text-muted">
                                    <MapPin className="w-3.5 h-3.5" /> Dirección de entrega *
                                </label>
                                <input
                                    id="checkout-address"
                                    type="text"
                                    value={form.address}
                                    onChange={updateField('address')}
                                    required
                                    placeholder="Cra. 1 #1-1, Barrio, Ciudad"
                                    className="w-full bg-bg-card border border-border text-text-primary placeholder:text-text-muted
                             font-body px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                             focus:border-primary/50 transition-colors"
                                />
                            </div>

                            {/* Notes */}
                            <div className="space-y-1.5">
                                <label htmlFor="checkout-notes" className="flex items-center gap-2 font-body text-sm text-text-muted">
                                    <FileText className="w-3.5 h-3.5" /> Notas especiales (opcional)
                                </label>
                                <textarea
                                    id="checkout-notes"
                                    value={form.notes}
                                    onChange={updateField('notes')}
                                    rows={3}
                                    placeholder="Sin cebollas, timbre 3B, etc."
                                    className="w-full bg-bg-card border border-border text-text-primary placeholder:text-text-muted
                             font-body px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                             focus:border-primary/50 transition-colors resize-none"
                                />
                            </div>

                            {/* Error */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        className="flex items-center gap-2 p-3 bg-accent/10 border border-accent/30 rounded-xl"
                                    >
                                        <AlertCircle className="w-4 h-4 text-accent flex-shrink-0" />
                                        <p className="font-body text-sm text-accent">{error}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-bg-main
                           font-body font-semibold text-base rounded-xl cursor-pointer
                           hover:bg-primary-light transition-colors duration-200
                           disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Procesando pedido...
                                    </>
                                ) : (
                                    <>
                                        Pagar con Wompi
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            <p className="text-center font-body text-xs text-text-muted">
                                Serás redirigido a la pasarela segura de Wompi para completar el pago
                            </p>
                        </form>
                    </motion.div>

                    {/* ─── Resumen del pedido ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h2 className="font-display text-xl text-text-primary mb-6">
                            Resumen
                        </h2>

                        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
                            {/* Items */}
                            <div className="divide-y divide-border">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4 p-4">
                                        {item.image && (
                                            <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-bg-elevated">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    sizes="56px"
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <p className="font-body text-sm font-semibold text-text-primary truncate">
                                                {item.name}
                                            </p>
                                            {item.size && (
                                                <p className="font-mono text-[11px] text-text-muted">{item.size}</p>
                                            )}
                                            <p className="font-mono text-xs text-text-muted">
                                                x{item.quantity}
                                            </p>
                                        </div>
                                        <p className="font-mono text-sm text-primary font-semibold flex-shrink-0">
                                            {(item.price * item.quantity).toLocaleString('es-CO', {
                                                style: 'currency', currency: 'COP', minimumFractionDigits: 0
                                            })}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="p-4 bg-bg-elevated space-y-2 border-t border-border">
                                <div className="flex justify-between font-body text-sm text-text-muted">
                                    <span>Subtotal</span>
                                    <span className="font-mono">
                                        {total.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}
                                    </span>
                                </div>
                                <div className="flex justify-between font-body text-sm text-text-muted">
                                    <span>Domicilio (base)</span>
                                    <span className="font-mono">
                                        {DELIVERY_FEE.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t border-border">
                                    <span className="font-body font-semibold text-text-primary">Total</span>
                                    <span className="font-mono text-xl text-primary font-bold">{formattedTotal}</span>
                                </div>
                            </div>

                            {/* Security badge */}
                            <div className="px-4 py-3 border-t border-border flex items-center justify-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <p className="font-body text-xs text-text-muted">
                                    Pago 100% seguro con Wompi · PCI DSS Compliant
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
