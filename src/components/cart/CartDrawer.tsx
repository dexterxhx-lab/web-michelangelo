'use client'

/**
 * CartDrawer v2 — Zustand-native, GPU-accelerated
 *
 * Skill: ui-ux-pro-max — transform translateX (NUNCA left/right), willChange, CLS=0
 * Skill: frontend-design — Luxury Italian Dark palette
 * Antigravity: spring animation, scroll lock, no layout shifts
 */

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen)
  const items = useCartStore((s) => s.items)
  const closeCart = useCartStore((s) => s.closeCart)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clearCart)
  const getTotal = useCartStore((s) => s.getTotal)
  const getItemCount = useCartStore((s) => s.getItemCount)

  const total = getTotal()
  const itemCount = getItemCount()

  // Scroll lock — sin layout shift
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = `${scrollbarWidth}px`
    } else {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }, [isOpen])

  // Close on Escape
  const closeRef = useRef(closeCart)
  closeRef.current = closeCart
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const formattedTotal = total.toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  })

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ─── Backdrop ─── */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* ─── Drawer Panel ─── GPU-accelerated slideIn ─── */}
          <motion.aside
            key="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 flex flex-col w-full max-w-md
                       bg-bg-elevated border-l border-border shadow-2xl"
            style={{ willChange: 'transform' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl text-text-primary">
                  Tu Pedido
                  {itemCount > 0 && (
                    <span className="ml-2 font-mono text-sm text-text-muted">
                      ({itemCount} {itemCount === 1 ? 'ítem' : 'ítems'})
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="w-9 h-9 flex items-center justify-center rounded-xl
                           hover:bg-border transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-bg-card scrollbar-thumb-border p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-bg-card border border-border flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-text-muted/40" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-text-primary">Carrito vacío</p>
                    <p className="font-body text-sm text-text-muted mt-1">
                      Agrega productos del menú para continuar
                    </p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="mt-2 px-6 py-2.5 border border-primary text-primary font-body text-sm font-semibold
                               rounded-xl cursor-pointer hover:bg-primary hover:text-bg-main transition-colors duration-200"
                  >
                    Explorar menú
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.2 }}
                        className="bg-bg-card border border-border rounded-xl p-4 flex gap-4"
                      >
                        {/* Image */}
                        {item.image && (
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-bg-elevated">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                        )}

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-body text-sm font-semibold text-text-primary truncate">
                            {item.name}
                          </h3>
                          {item.size && (
                            <p className="font-mono text-[11px] text-text-muted">{item.size}</p>
                          )}
                          <p className="font-mono text-sm text-primary font-semibold mt-0.5">
                            {(item.price * item.quantity).toLocaleString('es-CO', {
                              style: 'currency',
                              currency: 'COP',
                              minimumFractionDigits: 0,
                            })}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1 bg-bg-elevated border border-border rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                aria-label="Reducir cantidad"
                                className="w-7 h-7 flex items-center justify-center rounded-md
                                           hover:bg-border transition-colors cursor-pointer"
                              >
                                <Minus className="w-3 h-3 text-text-muted" />
                              </button>
                              <span className="w-6 text-center font-mono text-sm text-text-primary">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                aria-label="Aumentar cantidad"
                                className="w-7 h-7 flex items-center justify-center rounded-md
                                           hover:bg-border transition-colors cursor-pointer"
                              >
                                <Plus className="w-3 h-3 text-text-muted" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="ml-auto w-7 h-7 flex items-center justify-center text-accent
                                         hover:bg-accent/10 rounded-md transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Clear cart */}
                  <button
                    onClick={clearCart}
                    className="w-full py-2 text-sm font-body text-text-muted hover:text-accent
                               transition-colors cursor-pointer"
                  >
                    Vaciar carrito
                  </button>
                </div>
              )}
            </div>

            {/* Footer — visible only with items */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4 bg-bg-card">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="font-body text-text-muted">Subtotal</span>
                  <span className="font-mono text-text-primary font-semibold text-lg">
                    {formattedTotal}
                  </span>
                </div>
                <p className="font-body text-xs text-text-muted">
                  Envío calculado en el siguiente paso
                </p>

                {/* Upselling Dinámico — Aumenta el AOV (Average Order Value) */}
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-center justify-between gap-3">
                  <p className="font-body text-sm text-text-muted">
                    {items.some((i) => i.category?.includes('pizza')) ? '🍷 Te sugiero maridar tu pizza con la bebida ideal.' :
                      items.some((i) => i.category?.includes('pasta')) ? '🍕 Excelente elección. Te recomiendo acompañarla con una pizza al horno.' :
                        '🤌 Como asesor, te sugiero iniciar con una de nuestras entradas artesanales.'}
                  </p>
                  <Link
                    href={`/menu?category=${items.some((i) => i.category?.includes('pizza')) ? 'bebidas' : items.some((i) => i.category?.includes('pasta')) ? 'pizzas' : 'entradas'}`}
                    onClick={closeCart}
                    className="text-xs font-semibold text-primary hover:underline shrink-0 cursor-pointer"
                  >
                    Ver →
                  </Link>
                </div>

                {/* CTA — Ir al Checkout */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-bg-main
                             font-body font-semibold text-sm rounded-xl cursor-pointer
                             hover:bg-primary-light transition-colors duration-200"
                >
                  Ir al Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

// Default export for compatibility
export default CartDrawer
