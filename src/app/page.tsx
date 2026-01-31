'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CategoryType, Product, CartItem } from '@/types';
import { categories, products } from '@/data/products';
import { cartUtils } from '@/lib/cart';
import { Locale, localeStorage, useTranslation } from '@/lib/i18n';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CategoryFilter from '@/components/products/CategoryFilter';
import ProductCard from '@/components/products/ProductCard';
import ProductModal from '@/components/products/ProductModal';
import CartDrawer from '@/components/cart/CartDrawer';
import Toast from '@/components/ui/Toast';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ChatBot from '@/components/chat/ChatBot';

export default function Home() {
  const [locale, setLocale] = useState<Locale>('es');
  const { t } = useTranslation(locale);
  
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState({ message: '', isVisible: false });

  // Cargar carrito y locale desde localStorage
  useEffect(() => {
    setCart(cartUtils.getCart());
    setLocale(localeStorage.get());
  }, []);
  
  // Cambiar idioma
  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    localeStorage.set(newLocale);
  };

  // Filtrar productos
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  // Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: Product, size: any) => {
    const updatedCart = cartUtils.addItem(product, size);
    setCart(updatedCart);
    setToast({ message: `${product.name} ${t('product.added')}`, isVisible: true });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    const updatedCart = cartUtils.updateQuantity(itemId, quantity);
    setCart(updatedCart);
  };

  const handleRemoveItem = (itemId: string) => {
    const updatedCart = cartUtils.removeItem(itemId);
    setCart(updatedCart);
  };

  const handleClearCart = () => {
    cartUtils.clearCart();
    setCart([]);
  };

  const totalItems = cartUtils.getTotalItems(cart);

  return (
    <div className="min-h-screen bg-bg-main">
      {/* Navbar */}
      <Navbar 
        cartItemCount={totalItems} 
        onCartClick={() => setIsCartOpen(true)}
        locale={locale}
        onLocaleChange={handleLocaleChange}
      />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <div className="text-6xl mb-4">🍕</div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Michelangelo's</span>
            </h1>
          </div>
          <p className="text-xl text-text-muted max-w-2xl mx-auto mb-4">
            Pizzas artesanales • Pastas frescas • Lasañas gratinadas • Carnes a la parrilla
          </p>
          <p className="text-lg text-text-muted">
            Sabor auténtico italiano preparado con amor 🇮🇹✨
          </p>
        </motion.div>
      </section>

      {/* Filtros de Categoría */}
      <section className="container mx-auto px-4 mb-8">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      {/* Grid de Productos */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onClick={handleProductClick}
            />
          ))}
        </motion.div>

        {/* Mensaje si no hay productos */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-text-muted">No hay productos en esta categoría</p>
          </div>
        )}
      </section>

      {/* Modal de Producto */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
        onAddToCart={handleAddToCart}
      />

      {/* Carrito Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        locale={locale}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />

      {/* WhatsApp Button Flotante */}
      <WhatsAppButton />

      {/* ChatBot IA Asesor */}
      <ChatBot 
        locale={locale} 
        onAddToCart={(product) => {
          // Usar el primer tamaño disponible
          handleAddToCart(product, product.sizes[0]);
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
