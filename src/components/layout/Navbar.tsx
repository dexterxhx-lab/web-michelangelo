'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CartButton from '@/components/cart/CartButton';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { Locale } from '@/lib/i18n';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

export default function Navbar({ cartItemCount, onCartClick, locale = 'es', onLocaleChange = () => { } }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`
        sticky top-0 z-40 w-full
        transition-all duration-300
        ${scrolled
          ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
        }
      `}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          animate={{ scale: scrolled ? 0.9 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center text-2xl shadow-lg">
            🧘
          </div>
          <div>
            <h1 className="text-2xl font-condensed font-bold text-black dark:text-white uppercase tracking-wide">MICHELANGELO'S</h1>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 tracking-[0.2em] uppercase font-sans">Premium Casual</p>
          </div>
        </motion.div>

        {/* Acciones */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher currentLocale={locale} onLocaleChange={onLocaleChange} />
          <CartButton itemCount={cartItemCount} onClick={onCartClick} />
        </div>
      </div>
    </motion.nav>
  );
}
