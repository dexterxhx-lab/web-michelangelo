'use client'

/**
 * ProductCard v2 — FudoProduct nativa + Zustand useCartStore + ProductModal
 *
 * Skill: frontend-design — Luxury Italian Dark
 * Skill: ui-ux-pro-max — GPU hover scale, gold glow, cursor-pointer, CLS=0
 * Antigravity: willChange transform, NO layout shifts en hover
 *
 * CONVERSIÓN: onClick abre ProductModal con imagen completa + ingredientes → +% confianza.
 */

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, AlertCircle, Eye } from 'lucide-react'
import { useCartStore } from '@/store/cart.store'
import type { FudoProduct } from '@/services/fudo.service'
import { ProductModal } from './ProductModal'

interface ProductCardProps {
  product: FudoProduct
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const [added, setAdded] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const isOutOfStock = !product.available || product.stock === 0
  const isLowStock =
    product.available &&
    product.stock !== undefined &&
    product.stock > 0 &&
    product.stock <= 3

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation() // No abrir el modal al hacer clic en el botón
    if (isOutOfStock || added) return

    addItem({
      id: product.id,
      fudo_product_id: product.id,
      name: product.name,
      price: product.price,
      image: product.image ?? undefined,
      category: product.category,
    })

    // Micro-feedback visual
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      openCart()
    }, 700)
  }

  const formattedPrice = product.price.toLocaleString('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  })

  return (
    <>
      {/* ─── Card ─── */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.5) }}
        onClick={() => setShowModal(true)}
        className={`group relative bg-bg-card border border-border rounded-2xl overflow-hidden
                    flex flex-col cursor-pointer transition-all duration-300 ease-out
                    hover:border-primary/50 hover:shadow-gold-glow
                    ${isOutOfStock ? 'opacity-60' : ''}`}
        style={{ willChange: 'transform, box-shadow' }}
        aria-label={`Ver detalle de ${product.name}`}
      >
        {/* ─── Hint "Ver detalle" ─── */}
        <div className="absolute top-3 left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-mono px-2 py-1 rounded-full">
            <Eye className="w-3 h-3" />
            Ver detalle
          </span>
        </div>

        {/* ─── Stock Badges ─── */}
        {isLowStock && (
          <div className="absolute top-3 right-3 z-20 bg-accent text-white text-[11px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5">
            <AlertCircle className="w-3 h-3" />
            Últimas {product.stock}
          </div>
        )}

        {/* ─── Image ─── */}
        <div className="relative overflow-hidden bg-bg-elevated aspect-[4/3]">
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/75 z-10 flex items-center justify-center">
              <span className="font-display text-white text-xl tracking-[0.2em] uppercase">
                Agotado
              </span>
            </div>
          )}
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority={index < 6}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ willChange: 'transform' }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-4xl text-text-muted/30">🍕</span>
            </div>
          )}
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* ─── Content ─── */}
        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-display text-lg text-text-primary leading-snug mb-1 line-clamp-2">
            {product.name}
          </h3>

          {product.description && (
            <p className="font-body text-sm text-text-muted leading-relaxed line-clamp-2 mb-3">
              {product.description}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-mono text-xl text-primary font-semibold">
              {formattedPrice}
            </span>

            {/* Botón "Agregar" — stopPropagation para no abrir modal */}
            <button
              id={`add-to-cart-${product.id}`}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              aria-label={isOutOfStock ? `${product.name} agotado` : `Agregar ${product.name} al carrito`}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body font-semibold
                          cursor-pointer transition-all duration-200 select-none
                          disabled:opacity-40 disabled:cursor-not-allowed
                          ${added
                  ? 'bg-green-700 text-white scale-95'
                  : 'bg-primary text-bg-main hover:bg-primary-light active:scale-95'
                }`}
              style={{ willChange: 'transform' }}
            >
              <ShoppingCart className="w-4 h-4" />
              {added ? '¡Agregado!' : isOutOfStock ? 'Agotado' : 'Agregar'}
            </button>
          </div>
        </div>
      </motion.article>

      {/* ─── Modal de detalle ─── */}
      {showModal && (
        <ProductModal
          product={product}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}

// Default export for legacy page.tsx compatibility
export default ProductCard
