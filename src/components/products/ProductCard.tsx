'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { formatPrice } from '@/lib/cart';
import StarRating from '@/components/reviews/StarRating';
import { getReviewStats } from '@/data/reviews';
import ProductBadge from './ProductBadge';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  index?: number; // For priority image loading
}

export default function ProductCard({ product, onClick, onAddToCart, index = 0 }: ProductCardProps) {
  const hasNewTag = product.tags?.includes('new');
  const reviewStats = getReviewStats(product.id);
  const isPriority = index < 6; // First 6 images get priority loading

  // Stock validation
  const isOutOfStock = product.isInStock === false || (product.stock !== undefined && product.stock <= 0);
  const isLowStock = !isOutOfStock && product.stock !== undefined && product.stock < 10;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`product-card cursor-pointer relative shadow-sm transition-all duration-300 flex flex-col h-full group ${isOutOfStock ? 'opacity-60' : ''
        }`}
      onClick={() => !isOutOfStock && onClick(product)}
    >
      {/* Product Image - Vertical Layout (Top) */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        {/* Popularity Badge */}
        {product.badge && <ProductBadge type={product.badge} />}

        {/* Stock Badges */}
        {isOutOfStock && (
          <div className="absolute top-2 right-2 z-10 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            Agotado
          </div>
        )}
        {isLowStock && (
          <div className="absolute top-2 right-2 z-10 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            Últimas {product.stock} unidades
          </div>
        )}

        {/* Image Container */}
        <Image
          src={product.image}
          alt={`${product.name} - ${product.description.substring(0, 100)}`}
          fill
          priority={isPriority}
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${isOutOfStock ? 'grayscale' : ''
            }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Subtle gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Product Info - Below Image */}
      <div className="flex flex-col flex-1 p-4 md:p-5">
        {/* Title */}
        <h3 className="text-lg md:text-xl font-semibold mb-1 leading-tight text-white line-clamp-2">
          {product.name}
        </h3>

        {/* Star Rating */}
        {reviewStats.totalReviews > 0 && (
          <div className="flex items-center gap-1.5 mb-2">
            <StarRating rating={reviewStats.averageRating} size="sm" showNumber />
            <span className="text-xs text-gray-400">
              ({reviewStats.totalReviews})
            </span>
          </div>
        )}

        {/* Description - Truncated */}
        <p className="text-sm text-gray-400 mb-2 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Dough Type / Category */}
        <p className="text-xs text-secondary mb-auto">
          Masa Tradicional
        </p>

        {/* Price & Order Section - Bottom */}
        <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-gray-700">
          {/* Price */}
          <div
            className="text-xl md:text-2xl font-bold text-white"
            aria-label={`Precio: ${formatPrice(product.sizes[0].price)}`}
          >
            {formatPrice(product.sizes[0].price)}
          </div>

          {/* Order Button - Compact */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (!isOutOfStock) {
                onAddToCart(product);
              }
            }}
            disabled={isOutOfStock}
            className={`btn-order active:scale-95 ${isOutOfStock ? 'opacity-50 cursor-not-allowed bg-gray-600' : ''
              }`}
            aria-label={isOutOfStock ? `${product.name} agotado` : `Pedir ${product.name}`}
          >
            <span>{isOutOfStock ? 'AGOTADO' : 'PEDIR'}</span>
            {!isOutOfStock && <span className="text-base" aria-hidden="true">→</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
