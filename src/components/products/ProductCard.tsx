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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-lift hover:-translate-y-2 transition-all duration-400 cursor-pointer"
      onClick={() => onClick(product)}
    >
      {/* Imagen con zoom en hover */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-600"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* Badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {product.popular && (
            <Badge variant="popular">⭐ Popular</Badge>
          )}
          {product.vegetarian && (
            <Badge variant="vegetarian">
              <Leaf className="w-3 h-3" />
              Vegetariano
            </Badge>
          )}
          {product.spicy && (
            <Badge variant="spicy">
              <Flame className="w-3 h-3" />
              Picante
            </Badge>
          )}
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Contenido */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-text-dark mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-sm text-text-muted mb-4 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>

        {/* Precio y Botón */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-primary">
            {displayPrice}
          </span>
          
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Ver
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
