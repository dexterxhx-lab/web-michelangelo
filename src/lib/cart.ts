import { CartItem, Product, ProductSize } from '@/types';

const CART_KEY = 'michelangelo_cart';

export const cartUtils = {
  // Obtener carrito del localStorage
  getCart(): CartItem[] {
    if (typeof window === 'undefined') return [];
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  },

  // Guardar carrito en localStorage
  saveCart(cart: CartItem[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  },

  // Agregar producto al carrito
  addItem(product: Product, selectedSize: ProductSize): CartItem[] {
    const cart = this.getCart();
    const itemId = `${product.id}-${selectedSize.size}`;
    const existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: itemId,
        product,
        selectedSize,
        quantity: 1
      });
    }

    this.saveCart(cart);
    return cart;
  },

  // Remover producto del carrito
  removeItem(itemId: string): CartItem[] {
    const cart = this.getCart().filter(item => item.id !== itemId);
    this.saveCart(cart);
    return cart;
  },

  // Actualizar cantidad de un producto
  updateQuantity(itemId: string, quantity: number): CartItem[] {
    const cart = this.getCart();
    const item = cart.find(item => item.id === itemId);

    if (item) {
      if (quantity <= 0) {
        return this.removeItem(itemId);
      }
      item.quantity = quantity;
      this.saveCart(cart);
    }

    return cart;
  },

  // Limpiar carrito
  clearCart(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(CART_KEY);
  },

  // Calcular total del carrito
  getTotal(cart: CartItem[]): number {
    return cart.reduce((total, item) => total + (item.selectedSize.price * item.quantity), 0);
  },

  // Obtener cantidad total de items
  getTotalItems(cart: CartItem[]): number {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }
};

// Utilidades para formatear precios en COP
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
