// Sistema de internacionalización simple sin dependencias externas

export type Locale = 'es' | 'en';

export const LOCALES: Locale[] = ['es', 'en'];

export const DEFAULT_LOCALE: Locale = 'es';

// Traducciones del sitio
export const translations = {
  es: {
    // Navbar
    'navbar.tagline': 'Sabor Auténtico Italiano',
    
    // Hero
    'hero.title': 'Michelangelo\'s',
    'hero.subtitle': 'Pizzas artesanales • Pastas frescas • Lasañas gratinadas • Carnes a la parrilla',
    'hero.description': 'Sabor auténtico italiano preparado con amor 🇮🇹✨',
    
    // Categorías
    'categories.all': 'Todos',
    'categories.menu-ejecutivo': 'Menú Ejecutivo',
    'categories.asados': 'Asados',
    'categories.entradas': 'Entradas',
    'categories.lasagna': 'Lasagna',
    'categories.pastas': 'Pastas',
    'categories.pizzas-tradicionales': 'Pizzas Tradicionales',
    'categories.pizzas-especiales': 'Pizzas Especiales',
    'categories.bordes': 'Bordes Rellenos',
    'categories.bebidas': 'Bebidas',
    
    // Productos
    'product.from': 'Desde',
    'product.add': 'Agregar',
    'product.view': 'Ver',
    'product.popular': 'Popular',
    'product.vegetarian': 'Vegetariano',
    'product.spicy': 'Picante',
    'product.ingredients': 'Ingredientes',
    'product.price': 'Precio',
    'product.size': 'Tamaño',
    'product.size.small': 'Personal',
    'product.size.large': 'Familiar',
    'product.size.unico': 'Único',
    'product.addToCart': 'Agregar al Carrito',
    'product.added': 'agregado al carrito',
    'product.noProducts': 'No hay productos en esta categoría',
    
    // Carrito
    'cart.title': 'Carrito',
    'cart.empty': 'Tu carrito está vacío',
    'cart.emptyDesc': 'Agrega productos para continuar',
    'cart.total': 'Total',
    'cart.subtotal': 'Subtotal',
    'cart.deliveryFee': 'Envío',
    'cart.deliveryFree': 'GRATIS',
    'cart.discount': 'Descuento',
    'cart.clear': 'Limpiar carrito',
    'cart.checkout': 'Proceder al Pago',
    'cart.checkoutWhatsApp': 'Pedir por WhatsApp',
    'cart.itemsCount': 'productos',
    'cart.almostFreeDelivery': '¡Estás a solo {amount} de ENVÍO GRATIS!',
    'cart.freeDeliveryUnlocked': '🎉 ¡Envío GRATIS desbloqueado!',
    
    // WhatsApp
    'whatsapp.greeting': '¡Hola! Me gustaría hacer un pedido en Michelangelo\'s 🍕',
    'whatsapp.order': 'Hola! Quiero hacer el siguiente pedido:',
    'whatsapp.total': 'Total',
    'whatsapp.available': '¿Está disponible?',
    'whatsapp.tooltip': '¡Pide por WhatsApp!',
    
    // Footer
    'footer.contact': 'Contacto',
    'footer.followUs': 'Síguenos',
    'footer.schedule': 'Horarios',
    'footer.scheduleWeekdays': 'Lunes a Jueves: 12:00 PM - 10:00 PM',
    'footer.scheduleWeekend': 'Viernes a Domingo: 12:00 PM - 11:00 PM',
    'footer.orderWhatsApp': 'Pide por WhatsApp',
    'footer.rights': 'Todos los derechos reservados',
    'footer.madeWith': 'Hecho con ❤️ en Cartagena de Indias',
    
    // General
    'general.loading': 'Cargando...',
    'general.error': 'Error',
    'general.success': 'Éxito',
    'general.close': 'Cerrar',
    'general.cancel': 'Cancelar',
    'general.confirm': 'Confirmar',
    'general.yes': 'Sí',
    'general.no': 'No',
  },
  
  en: {
    // Navbar
    'navbar.tagline': 'Authentic Italian Flavor',
    
    // Hero
    'hero.title': 'Michelangelo\'s',
    'hero.subtitle': 'Artisan Pizzas • Fresh Pasta • Baked Lasagna • Grilled Meats',
    'hero.description': 'Authentic Italian flavor prepared with love 🇮🇹✨',
    
    // Categories
    'categories.all': 'All',
    'categories.menu-ejecutivo': 'Executive Menu',
    'categories.asados': 'Grilled',
    'categories.entradas': 'Appetizers',
    'categories.lasagna': 'Lasagna',
    'categories.pastas': 'Pasta',
    'categories.pizzas-tradicionales': 'Traditional Pizzas',
    'categories.pizzas-especiales': 'Special Pizzas',
    'categories.bordes': 'Stuffed Crust',
    'categories.bebidas': 'Beverages',
    
    // Products
    'product.from': 'From',
    'product.add': 'Add',
    'product.view': 'View',
    'product.popular': 'Popular',
    'product.vegetarian': 'Vegetarian',
    'product.spicy': 'Spicy',
    'product.ingredients': 'Ingredients',
    'product.price': 'Price',
    'product.size': 'Size',
    'product.size.small': 'Personal',
    'product.size.large': 'Family',
    'product.size.unico': 'Single',
    'product.addToCart': 'Add to Cart',
    'product.added': 'added to cart',
    'product.noProducts': 'No products in this category',
    
    // Cart
    'cart.title': 'Cart',
    'cart.empty': 'Your cart is empty',
    'cart.emptyDesc': 'Add products to continue',
    'cart.total': 'Total',
    'cart.subtotal': 'Subtotal',
    'cart.deliveryFee': 'Delivery',
    'cart.deliveryFree': 'FREE',
    'cart.discount': 'Discount',
    'cart.clear': 'Clear cart',
    'cart.checkout': 'Proceed to Checkout',
    'cart.checkoutWhatsApp': 'Order via WhatsApp',
    'cart.itemsCount': 'items',
    'cart.almostFreeDelivery': 'You\'re only {amount} away from FREE DELIVERY!',
    'cart.freeDeliveryUnlocked': '🎉 FREE Delivery unlocked!',
    
    // WhatsApp
    'whatsapp.greeting': 'Hello! I would like to place an order at Michelangelo\'s 🍕',
    'whatsapp.order': 'Hello! I want to place the following order:',
    'whatsapp.total': 'Total',
    'whatsapp.available': 'Is it available?',
    'whatsapp.tooltip': 'Order via WhatsApp!',
    
    // Footer
    'footer.contact': 'Contact',
    'footer.followUs': 'Follow Us',
    'footer.schedule': 'Hours',
    'footer.scheduleWeekdays': 'Monday to Thursday: 12:00 PM - 10:00 PM',
    'footer.scheduleWeekend': 'Friday to Sunday: 12:00 PM - 11:00 PM',
    'footer.orderWhatsApp': 'Order via WhatsApp',
    'footer.rights': 'All rights reserved',
    'footer.madeWith': 'Made with ❤️ in Cartagena de Indias',
    
    // General
    'general.loading': 'Loading...',
    'general.error': 'Error',
    'general.success': 'Success',
    'general.close': 'Close',
    'general.cancel': 'Cancel',
    'general.confirm': 'Confirm',
    'general.yes': 'Yes',
    'general.no': 'No',
  }
};

// Hook para usar traducciones
export function useTranslation(locale: Locale = DEFAULT_LOCALE) {
  const t = (key: string, params?: Record<string, string | number>): string => {
    let text = translations[locale][key as keyof typeof translations.es] || key;
    
    // Reemplazar parámetros {param}
    if (params) {
      Object.keys(params).forEach(param => {
        text = text.replace(`{${param}}`, String(params[param]));
      });
    }
    
    return text;
  };
  
  return { t, locale };
}

// Utilidad para guardar/recuperar idioma
export const localeStorage = {
  get(): Locale {
    if (typeof window === 'undefined') return DEFAULT_LOCALE;
    const stored = localStorage.getItem('locale');
    return (stored as Locale) || DEFAULT_LOCALE;
  },
  
  set(locale: Locale): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('locale', locale);
  }
};
