'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ShoppingCart, Phone, MapPin, Award, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '@/components/ui/ThemeToggle';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
  locale: string;
  onLocaleChange: (locale: 'es' | 'en') => void;
}

export default function Navbar({
  cartItemCount,
  onCartClick,
  locale,
  onLocaleChange,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Sidebar - Collapsible */}
      <motion.aside
        initial={{ width: '80px' }}
        animate={{ width: isMobileMenuOpen ? '250px' : '80px' }}
        className="hidden md:flex fixed left-0 top-0 h-screen bg-[#1A1A1A] border-r border-[#2C2C2C] shadow-2xl flex-col items-center py-6 z-50 overflow-hidden"
      >
        {/* Toggle / Hamburger (Top) */}
        <button
          onClick={toggleMobileMenu} // Reusing this state for desktop collapse toggle
          className="mb-8 p-3 text-white hover:bg-white/10 rounded-xl transition-colors"
          aria-label={isMobileMenuOpen ? "Contraer menú" : "Expandir menú"}
        >
          {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-6 items-center w-full px-2 flex-1">
          {/* Menu */}
          <button className={`flex items-center gap-4 text-white hover:text-primary transition-colors w-full p-2 rounded-xl hover:bg-white/5 ${isMobileMenuOpen ? 'justify-start px-4' : 'justify-center'}`}>
            <div className="min-w-[40px] flex justify-center">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="10" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            {isMobileMenuOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm uppercase font-bold tracking-wide whitespace-nowrap"
              >
                Menú
              </motion.span>
            )}
          </button>

          {/* Delivery Zone */}
          <button className={`flex items-center gap-4 text-white hover:text-primary transition-colors w-full p-2 rounded-xl hover:bg-white/5 ${isMobileMenuOpen ? 'justify-start px-4' : 'justify-center'}`}>
            <div className="min-w-[40px] flex justify-center">
              <MapPin className="w-8 h-8" />
            </div>
            {isMobileMenuOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm uppercase font-bold tracking-wide whitespace-nowrap"
              >
                Zona de Entrega
              </motion.span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartClick}
            className={`flex items-center gap-4 text-white hover:text-primary transition-colors w-full p-2 rounded-xl hover:bg-white/5 relative ${isMobileMenuOpen ? 'justify-start px-4' : 'justify-center'}`}
          >
            <div className="min-w-[40px] flex justify-center relative">
              <ShoppingCart className="w-8 h-8" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  {cartItemCount}
                </span>
              )}
            </div>
            {isMobileMenuOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm uppercase font-bold tracking-wide whitespace-nowrap"
              >
                Carrito
              </motion.span>
            )}
          </button>

          {/* Points */}
          <button className={`flex items-center gap-4 text-white hover:text-primary transition-colors w-full p-2 rounded-xl hover:bg-white/5 ${isMobileMenuOpen ? 'justify-start px-4' : 'justify-center'}`}>
            <div className="min-w-[40px] flex justify-center">
              <Award className="w-8 h-8" />
            </div>
            {isMobileMenuOpen && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm uppercase font-bold tracking-wide whitespace-nowrap"
              >
                Puntos
              </motion.span>
            )}
          </button>
        </nav>

        {/* Bottom Section */}
        <div className={`flex flex-col items-center gap-6 w-full ${isMobileMenuOpen ? 'px-6 items-start' : 'px-2'}`}>
          {/* Phone */}
          <a href="tel:+573205738588" className={`flex items-center gap-3 text-white hover:text-cyan-400 transition-colors w-full ${isMobileMenuOpen ? 'justify-start' : 'justify-center'}`}>
            <Phone className="w-6 h-6" />
            {isMobileMenuOpen && <span className="text-sm">320 573 85 88</span>}
          </a>

          {/* Theme Toggle */}
          <div className={`${isMobileMenuOpen ? 'self-start' : 'self-center'}`}>
            <ThemeToggle />
          </div>

          {/* Language Switcher */}
          <div className="flex gap-2 justify-center w-full">
            <button
              onClick={() => onLocaleChange('es')}
              className={`text-xs uppercase font-bold transition-colors ${locale === 'es' ? 'text-primary' : 'text-white/60 hover:text-white'}`}
            >
              ES
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => onLocaleChange('en')}
              className={`text-xs uppercase font-bold transition-colors ${locale === 'en' ? 'text-primary' : 'text-white/60 hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Top Bar - Dark Brand Style */}
      <header className="md:hidden fixed top-0 left-0 right-0 bg-[#050505] border-b border-[#2C2C2C] z-50 h-16 flex items-center justify-between px-4">
        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMobileMenuOpen}
          className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors touch-target"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>

        {/* Logo with Glow */}
        <div className="relative w-20 h-20 flex justify-center items-center">
          {/* Mobile Glow */}
          <div className="absolute inset-0 bg-orange-500/20 blur-[20px] rounded-full scale-150" />
          <Image
            src="/images/logo-mobile.png"
            alt="Michelangelo's"
            fill
            sizes="80px"
            className="object-contain relative z-10"
            priority
          />
        </div>

        {/* Cart Button */}
        <button
          onClick={onCartClick}
          className="relative p-2 text-white hover:bg-white/10 rounded-lg transition-colors touch-target"
          aria-label="Abrir carrito"
        >
          <ShoppingCart className="w-6 h-6" />
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg shadow-orange-500/30">
              {cartItemCount}
            </span>
          )}
        </button>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="md:hidden fixed inset-0 bg-black/50 z-40 pt-16"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed left-0 top-16 bottom-0 w-64 bg-[#121212] border-r border-[#2C2C2C] shadow-xl z-50 overflow-y-auto"
            >
              <nav className="flex flex-col p-4 gap-2">
                {/* Menu Items */}
                <button
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 p-3 text-white hover:bg-white/5 rounded-lg transition-colors text-left touch-target group"
                >
                  <svg className="w-5 h-5 text-primary group-hover:text-amber-500 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                  <span>Menú</span>
                </button>

                <button
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 p-3 text-white hover:bg-white/5 rounded-lg transition-colors text-left touch-target group"
                >
                  <MapPin className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                  <span>Zona de Entrega</span>
                </button>

                <button
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 p-3 text-white hover:bg-white/5 rounded-lg transition-colors text-left touch-target group"
                >
                  <Award className="w-5 h-5 text-secondary group-hover:text-white transition-colors" />
                  <span>Puntos</span>
                </button>

                <hr className="my-4 border-[#2C2C2C]" />

                {/* Contact */}
                <a
                  href="tel:+573205738588"
                  className="flex items-center gap-3 p-3 text-white hover:bg-white/5 rounded-lg transition-colors touch-target"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">320 573 85 88</span>
                </a>

                <hr className="my-4 border-gray-200 dark:border-gray-700" />

                {/* Theme Toggle */}
                <div className="p-3">
                  <ThemeToggle />
                </div>

                {/* Language Switcher */}
                <div className="flex gap-2 p-3">
                  <button
                    onClick={() => { onLocaleChange('es'); closeMobileMenu(); }}
                    className={`flex-1 px-3 py-2 rounded touch-target transition-all ${locale === 'es' ? 'bg-primary text-white shadow-lg shadow-orange-500/20' : 'bg-[#2C2C2C] text-gray-400'}`}
                  >
                    ES
                  </button>
                  <button
                    onClick={() => { onLocaleChange('en'); closeMobileMenu(); }}
                    className={`flex-1 px-3 py-2 rounded touch-target transition-all ${locale === 'en' ? 'bg-primary text-white shadow-lg shadow-orange-500/20' : 'bg-[#2C2C2C] text-gray-400'}`}
                  >
                    EN
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
