'use client';

import { Product } from '@/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { ShoppingCart, Flame, Leaf } from 'lucide-react';
import { formatPrice } from '@/lib/cart';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onClick }: ProductCardProps) {
  // Determinar qué precio mostrar
  const displayPrice = product.sizes.length === 1
    ? formatPrice(product.sizes[0].price)
    : `Desde ${formatPrice(product.sizes[0].price)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col items-center w-full max-w-[300px] mx-auto transition-all duration-300"
      onClick={() => onClick(product)}
    >
      {/* 1. Circular Image Container - FLOATING */}
      <div className="relative w-[260px] h-[260px] mb-6 drop-shadow-2xl">
        <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-float group-hover:scale-105 transition-transform duration-500 ease-out">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 300px"
          />
        </div>

        {/* Floating Badge (Top Right) */}
        {product.popular && (
          <div className="absolute top-0 right-0 bg-accent-mint text-white text-xs font-bold uppercase tracking-wider px-3 py-3 rounded-full shadow-lg z-10 w-12 h-12 flex items-center justify-center -rotate-12">
            NEW
          </div>
        )}
      </div>

      {/* 2. Content */}
      <div className="flex flex-col items-center text-center w-full px-2">
        <h3 className="text-[22px] font-condensed font-medium text-black uppercase tracking-wide leading-tight mb-2">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 font-sans mb-4 line-clamp-2 max-w-[240px]">
          {product.description}
        </p>

        {/* Price Row */}
        <div className="text-2xl font-bold font-condensed text-black dark:text-white mb-5">
          {displayPrice}
        </div>

        {/* 3. ORDER BLOCK - The Black Bar */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-full h-[55px] bg-black text-white flex items-center justify-between px-6 cursor-pointer hover:bg-gray-900 transition-colors shadow-lg active:scale-95 transform duration-150"
        >
          <div className="flex items-center gap-3">
            <span className="font-condensed font-bold text-lg uppercase tracking-wider">PEDIR</span>
            {/* Hand Icon pointing right */}
            <span>👉</span>
          </div>

          {/* Counter simulation (Visual only for card) */}
          <div className="h-full border-l border-white/20 pl-4 flex items-center justify-center font-mono text-lg">
            +
          </div>
        </div>
      </div>
    </motion.div>
  );
}
