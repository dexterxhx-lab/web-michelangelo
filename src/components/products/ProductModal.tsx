'use client'

/**
 * ProductModal — Vista de detalle del producto (Fudo-native)
 *
 * Skill: frontend-design — Luxury Italian Dark, slide-in GPU panel
 * Skill: ui-ux-pro-max — imagen hero full-width, CTA claro, willChange, CLS=0
 * Antigravity: spring animation, scroll lock, no layout shifts
 *
 * CONVERSIÓN: Muestra imagen en alta res + ingredientes completos → cliente sabe
 * exactamente lo que compra → +% de confianza = +% de conversión.
 */

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ShoppingCart, AlertCircle, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cart.store'
import type { FudoProduct } from '@/services/fudo.service'

interface ProductModalProps {
  product: FudoProduct | null
  onClose: () => void
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const [added, setAdded] = useState(false)

  const isOpen = !!product
  const isOutOfStock = product ? (!product.available || product.stock === 0) : false
  const isLowStock = product?.available && product.stock !== undefined && product.stock > 0 && product.stock <= 3

  // Scroll lock
  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }, [isOpen])

  // Close on Escape
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onCloseRef.current() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const handleAddToCart = () => {
    if (!product || isOutOfStock || added) return
    addItem({
      id: product.id,
      fudo_product_id: product.id,
      name: product.name,
      price: product.price,
      image: product.image ?? undefined,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      onClose()
      openCart()
    }, 900)
  }

  const formattedPrice = product?.price.toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  })

  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          {/* ─── Backdrop ─── */}
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* ─── Panel lateral (slide from right) ─── */}
          <motion.aside
            key="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Detalle de ${product.name}`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 inset-y-0 z-50 w-full max-w-lg flex flex-col
                       bg-bg-elevated border-l border-border shadow-2xl overflow-hidden"
            style={{ willChange: 'transform' }}
          >
            {/* ─── Imagen Hero ─── */}
            <div className="relative w-full aspect-[4/3] bg-bg-card flex-shrink-0 overflow-hidden">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                  style={{ willChange: 'transform' }}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl">🍕</span>
                </div>
              )}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-elevated via-transparent to-transparent" />

              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Cerrar detalle"
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center
                           bg-black/50 backdrop-blur-sm text-white rounded-full
                           hover:bg-black/70 transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Stock badges */}
              {isOutOfStock && (
                <div className="absolute top-4 left-4 bg-black/80 text-white text-xs font-mono px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-accent" />
                  Agotado temporalmente
                </div>
              )}
              {isLowStock && !isOutOfStock && (
                <div className="absolute top-4 left-4 bg-accent/90 text-white text-xs font-mono px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  ⚡ Últimas {product.stock} unidades
                </div>
              )}
            </div>

            {/* ─── Contenido scrollable ─── */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border">
              <div className="p-6 space-y-5">

                {/* Nombre y precio */}
                <div>
                  <h2 className="font-display text-2xl text-text-primary leading-tight">
                    {product.name}
                  </h2>
                  <p className="font-mono text-3xl text-primary font-semibold mt-2">
                    {formattedPrice}
                  </p>
                  <p className="font-body text-xs text-text-muted mt-0.5">Precio por unidad · IVA incluido</p>
                </div>

                {/* Descripción */}
                {product.description && (
                  <div>
                    <h3 className="font-body text-xs font-bold uppercase tracking-widest text-text-muted mb-2">
                      Descripción
                    </h3>
                    <p className="font-body text-sm text-text-primary leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}

                {/* Tags (ingredientes/categoría) */}
                {product.tags && product.tags.length > 0 && (
                  <div>
                    <h3 className="font-body text-xs font-bold uppercase tracking-widest text-text-muted mb-2">
                      Ingredientes / Características
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-bg-card border border-border rounded-full
                                     font-body text-xs text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Nota de autenticidad */}
                <div className="bg-primary/5 border border-primary/15 rounded-xl p-4 flex gap-3">
                  <span className="text-2xl flex-shrink-0">🔥</span>
                  <div>
                    <p className="font-body text-sm text-text-primary font-semibold">
                      Hecho al horno de leña
                    </p>
                    <p className="font-body text-xs text-text-muted mt-0.5">
                      Masa napolitana fermentada 48h · Ingredientes frescos · Técnica italiana auténtica
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* ─── Footer CTA ─── */}
            <div className="p-5 border-t border-border bg-bg-card flex-shrink-0">
              <button
                id={`modal-add-to-cart-${product.id}`}
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                aria-label={isOutOfStock ? `${product.name} agotado` : `Agregar ${product.name} al carrito`}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl
                             font-body font-semibold text-base cursor-pointer
                             transition-all duration-200 select-none active:scale-[0.98]
                             disabled:opacity-40 disabled:cursor-not-allowed
                             ${added
                    ? 'bg-green-700 text-white'
                    : isOutOfStock
                      ? 'bg-border text-text-muted'
                      : 'bg-primary text-bg-main hover:bg-primary-light'
                  }`}
                style={{ willChange: 'transform' }}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    ¡Agregado al carrito!
                  </>
                ) : isOutOfStock ? (
                  <>
                    <AlertCircle className="w-5 h-5" />
                    Agotado temporalmente
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Agregar — {formattedPrice}
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export default ProductModal
