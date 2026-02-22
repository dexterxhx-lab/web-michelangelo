'use client';

import { Product, ProductSize } from '@/types';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { X, ShoppingCart, Flame, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/cart';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: ProductSize) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);

  // Establecer tamaño inicial cuando se abre el modal
  useEffect(() => {
    if (product && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  // Bloquear scroll cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!product) return null;

  const getSizeLabel = (size: string) => {
    switch (size) {
      case 'small': return 'Personal';
      case 'large': return 'Familiar';
      case 'unico': return 'Único';
      default: return size;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-text-dark/85 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal Content */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
              className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Botón cerrar */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg hover:scale-110 transition-all duration-200"
              >
                <X className="w-6 h-6 text-text-dark" />
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                {/* Imagen */}
                <div className="relative aspect-square md:aspect-auto md:min-h-[500px] bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Badges en imagen */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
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
                </div>

                {/* Información */}
                <div className="p-8 md:p-10 flex flex-col">
                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">
                      {product.name}
                    </h2>

                    <p className="text-lg text-text-muted mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Ingredientes */}
                    {product.ingredients && product.ingredients.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-sm font-semibold text-text-dark uppercase tracking-wide mb-3">
                          Ingredientes
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {product.ingredients.map((ingredient, index) => (
                            <span
                              key={index}
                              className="bg-bg-main px-3 py-1.5 rounded-full text-sm text-text-dark"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Selector de Tamaño */}
                    {product.sizes.length > 1 && (
                      <div className="mb-8">
                        <h3 className="text-sm font-semibold text-text-dark uppercase tracking-wide mb-3">
                          Tamaño
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                          {product.sizes.map((size) => (
                            <button
                              key={size.size}
                              onClick={() => setSelectedSize(size)}
                              className={`
                                p-4 rounded-xl border-2 transition-all duration-200
                                ${selectedSize?.size === size.size
                                  ? 'border-primary bg-primary/5'
                                  : 'border-gray-200 hover:border-primary/50'
                                }
                              `}
                            >
                              <div className="text-sm font-semibold text-text-dark mb-1">
                                {getSizeLabel(size.size)}
                              </div>
                              <div className="text-lg font-bold text-primary">
                                {formatPrice(size.price)}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Precio y Acción */}
                  <div className="border-t border-gray-200 pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm text-text-muted mb-1">Precio</p>
                        <p className="text-4xl font-bold gradient-text">
                          {selectedSize ? formatPrice(selectedSize.price) : formatPrice(product.sizes[0].price)}
                        </p>
                      </div>
                    </div>

                    <Button
                      fullWidth
                      size="lg"
                      onClick={() => {
                        if (selectedSize) {
                          onAddToCart(product, selectedSize);
                          onClose();
                        }
                      }}
                      className="flex items-center justify-center gap-3"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Agregar al Carrito
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
