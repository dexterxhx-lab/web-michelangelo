'use client';

import { CartItem } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import CartSummary from '@/components/cart/CartSummary';
import { useEffect } from 'react';
import { formatPrice } from '@/lib/cart';
import { Locale } from '@/lib/i18n';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  locale?: Locale;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  locale = 'es'
}: CartDrawerProps) {
  // Bloquear scroll cuando está abierto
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

  const total = cart.reduce((sum, item) => sum + (item.selectedSize.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getSizeLabel = (size: string) => {
    switch (size) {
      case 'small': return 'Personal';
      case 'large': return 'Familiar';
      case 'unico': return '';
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
            className="fixed inset-0 bg-text-dark/85 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-text-dark">
                  Carrito ({totalItems})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
                  <p className="text-lg text-text-muted">Tu carrito está vacío</p>
                  <p className="text-sm text-text-muted mt-2">Agrega productos para continuar</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex gap-4">
                        {/* Imagen */}
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-text-dark mb-1 truncate">
                            {item.product.name}
                          </h3>
                          {item.selectedSize.size !== 'unico' && (
                            <p className="text-xs text-text-muted mb-1">
                              {getSizeLabel(item.selectedSize.size)}
                            </p>
                          )}
                          <p className="text-sm text-primary font-bold mb-3">
                            {formatPrice(item.selectedSize.price)}
                          </p>

                          {/* Controles de cantidad */}
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-full p-1">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="ml-auto p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Botón limpiar carrito */}
                  {cart.length > 0 && (
                    <button
                      onClick={onClearCart}
                      className="w-full py-2 text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                    >
                      Limpiar carrito
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 p-6 space-y-4">
                {/* Resumen de costos */}
                <CartSummary cart={cart} locale={locale} />

                {/* Botón checkout via WhatsApp */}
                <Button
                  fullWidth
                  size="lg"
                  onClick={() => {
                    const items = cart.map(item =>
                      `• ${item.product.name} ${item.selectedSize.size !== 'unico' ? `(${item.selectedSize.size === 'small' ? 'Personal' : 'Familiar'})` : ''} x${item.quantity} - ${formatPrice(item.selectedSize.price * item.quantity)}`
                    ).join('\n');

                    const message = `Hola! Quiero hacer el siguiente pedido:\n\n${items}\n\n*Total: ${formatPrice(total)}*\n\n¿Está disponible?`;
                    const whatsappUrl = `https://wa.me/573205738588?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="flex items-center justify-center gap-2"
                >
                  Pedir por WhatsApp
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
