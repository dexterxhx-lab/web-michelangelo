'use client';

import { CartItem } from '@/types';
import { formatPrice } from '@/lib/cart';
import { Package, Truck, Tag } from 'lucide-react';

interface CartSummaryProps {
  cart: CartItem[];
  locale?: string;
}

export default function CartSummary({ cart, locale = 'es' }: CartSummaryProps) {
  const subtotal = cart.reduce((sum, item) => sum + (item.selectedSize.price * item.quantity), 0);
  
  // Lógica de envío
  const FREE_DELIVERY_THRESHOLD = 80000;
  const DELIVERY_FEE = 5000;
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const almostFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;
  
  // Descuentos (ejemplo)
  const discount = 0;
  
  const total = subtotal + deliveryFee - discount;

  const translations = {
    es: {
      subtotal: 'Subtotal',
      delivery: 'Envío',
      deliveryFree: 'GRATIS',
      discount: 'Descuento',
      total: 'Total',
      almostFree: `¡Estás a solo ${formatPrice(almostFreeDelivery)} de ENVÍO GRATIS!`,
      freeUnlocked: '🎉 ¡Envío GRATIS desbloqueado!'
    },
    en: {
      subtotal: 'Subtotal',
      delivery: 'Delivery',
      deliveryFree: 'FREE',
      discount: 'Discount',
      total: 'Total',
      almostFree: `You're only ${formatPrice(almostFreeDelivery)} away from FREE DELIVERY!`,
      freeUnlocked: '🎉 FREE Delivery unlocked!'
    }
  };

  const t = translations[locale as keyof typeof translations] || translations.es;

  return (
    <div className="space-y-4">
      {/* Barra de progreso de envío gratis */}
      {subtotal < FREE_DELIVERY_THRESHOLD && (
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-5 h-5 text-accent" />
            <p className="text-sm font-medium text-accent">{t.almostFree}</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {subtotal >= FREE_DELIVERY_THRESHOLD && (
        <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-accent" />
            <p className="text-sm font-medium text-accent">{t.freeUnlocked}</p>
          </div>
        </div>
      )}

      {/* Resumen de costos */}
      <div className="space-y-3 bg-gray-50 rounded-lg p-4">
        {/* Subtotal */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted">{t.subtotal}</span>
          </div>
          <span className="font-semibold text-text-dark">{formatPrice(subtotal)}</span>
        </div>

        {/* Envío */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted">{t.delivery}</span>
          </div>
          {deliveryFee === 0 ? (
            <span className="font-bold text-accent">{t.deliveryFree}</span>
          ) : (
            <span className="font-semibold text-text-dark">{formatPrice(deliveryFee)}</span>
          )}
        </div>

        {/* Descuento (si aplica) */}
        {discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" />
              <span className="text-text-muted">{t.discount}</span>
            </div>
            <span className="font-semibold text-primary">-{formatPrice(discount)}</span>
          </div>
        )}

        {/* Línea divisoria */}
        <div className="border-t border-gray-300 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-text-dark">{t.total}</span>
            <span className="text-2xl font-bold gradient-text">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
