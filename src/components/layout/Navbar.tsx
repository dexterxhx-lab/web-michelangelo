'use client'

/**
 * Navbar v2 — Zustand-native
 * Conecta al useCartStore directamente, sin prop drilling.
 *
 * Skill: frontend-design — Luxury Italian Dark, sidebar colapsable GPU-accelerated
 * Skill: ui-ux-pro-max — cursor-pointer, CLS=0, willChange transform
 */

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, MapPin, Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/cart.store'

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const toggleCart = useCartStore((s) => s.toggleCart)
  const itemCount = useCartStore((s) => s.getItemCount())

  const navLinks = [
    { label: 'Menú', href: '/menu', icon: null },
    { label: 'Zona de Entrega', href: '#location', icon: MapPin },
    { label: 'Contáctanos', href: 'tel:+573205738588', icon: Phone },
  ]

  return (
    <>
      {/* ─── Desktop Sidebar ─── */}
      <motion.aside
        initial={{ width: '72px' }}
        animate={{ width: isSidebarOpen ? '220px' : '72px' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="hidden md:flex fixed left-0 top-0 h-screen bg-bg-dark border-r border-border
                   shadow-xl flex-col items-center py-6 z-40 overflow-hidden"
        style={{ willChange: 'width' }}
        aria-label="Navegación lateral"
      >
        {/* Toggle */}
        <button
          onClick={() => setIsSidebarOpen((p) => !p)}
          aria-label={isSidebarOpen ? 'Contraer menú' : 'Expandir menú'}
          className="mb-6 p-2.5 text-text-muted hover:text-primary hover:bg-bg-elevated
                     rounded-xl transition-colors cursor-pointer"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <div className="relative w-10 h-10 mb-8">
          <Image
            src="/images/logo-mobile.png"
            alt="Michelangelo's"
            fill
            sizes="40px"
            className="object-contain"
            priority
          />
        </div>

        {/* Nav Items */}
        <nav className="flex flex-col gap-1 w-full px-2 flex-1">
          {navLinks.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl text-text-muted
                         hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
            >
              <div className="w-8 flex justify-center flex-shrink-0">
                {Icon ? (
                  <Icon className="w-5 h-5" />
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                  </svg>
                )}
              </div>
              {isSidebarOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-body whitespace-nowrap"
                >
                  {label}
                </motion.span>
              )}
            </Link>
          ))}
        </nav>

        {/* Cart Trigger */}
        <button
          id="navbar-cart-button"
          onClick={toggleCart}
          aria-label={`Abrir carrito (${itemCount} ítems)`}
          className="relative p-2.5 text-text-muted hover:text-primary hover:bg-bg-elevated
                     rounded-xl transition-colors cursor-pointer mt-auto"
        >
          <ShoppingCart className="w-6 h-6" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-bg-main text-[10px]
                             font-mono font-bold rounded-full flex items-center justify-center">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </button>
      </motion.aside>

      {/* ─── Mobile Top Header ─── */}
      <header className="md:hidden fixed top-0 left-0 right-0 bg-bg-dark border-b border-border
                         z-40 h-16 flex items-center justify-between px-4">
        {/* Hamburger */}
        <button
          onClick={() => setIsSidebarOpen((p) => !p)}
          aria-label={isSidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isSidebarOpen}
          className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-elevated
                     rounded-lg transition-colors cursor-pointer"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo centered */}
        <div className="relative w-24 h-10">
          <Image
            src="/images/logo-mobile.png"
            alt="Michelangelo's"
            fill
            sizes="96px"
            className="object-contain"
            priority
          />
        </div>

        {/* Cart */}
        <button
          id="mobile-cart-button"
          onClick={toggleCart}
          aria-label={`Abrir carrito (${itemCount} ítems)`}
          className="relative p-2 text-text-muted hover:text-primary hover:bg-bg-elevated
                     rounded-lg transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-6 h-6" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-bg-main text-[10px]
                             font-mono font-bold rounded-full flex items-center justify-center">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </button>
      </header>

      {/* ─── Mobile Slide Drawer ─── */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              key="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden fixed inset-0 bg-black/60 z-30 pt-16"
              aria-hidden="true"
            />
            <motion.nav
              key="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="md:hidden fixed left-0 top-16 bottom-0 w-64 bg-bg-dark border-r border-border
                         shadow-xl z-40 overflow-y-auto"
              style={{ willChange: 'transform' }}
            >
              <div className="flex flex-col p-4 gap-1">
                {navLinks.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-xl text-text-muted
                               hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
                  >
                    {Icon && <Icon className="w-5 h-5 flex-shrink-0 text-primary/70" />}
                    <span className="font-body text-sm">{label}</span>
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-border">
                  <button
                    onClick={() => { toggleCart(); setIsSidebarOpen(false) }}
                    className="flex items-center gap-3 w-full p-3 rounded-xl text-text-muted
                               hover:text-text-primary hover:bg-bg-elevated transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-5 h-5 text-primary/70" />
                    <span className="font-body text-sm">
                      Carrito {itemCount > 0 && `(${itemCount})`}
                    </span>
                  </button>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
