'use client';

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { CategoryType, Product, CartItem, ProductSize, MenuFilterCategory, DietaryFilter } from '@/types';
import { categories, products } from '@/data/products';
import { cartUtils } from '@/lib/cart';
import { Locale, localeStorage, useTranslation } from '@/lib/i18n';

import { fetchMenu } from '@/lib/api';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';

import ProductCard from '@/components/products/ProductCard';
import CartDrawer from '@/components/cart/CartDrawer';
import Toast from '@/components/ui/Toast';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import CategoryFilterBar from '@/components/products/CategoryFilterBar';

// Lazy load heavy components for better performance
const ChatBot = lazy(() => import('@/components/chat/ChatBot'));
const ProductModal = lazy(() => import('@/components/products/ProductModal'));
const ProductDetailModal = lazy(() => import('@/components/products/ProductDetailModal'));
const UpsellModal = lazy(() => import('@/components/cart/UpsellModal'));

export default function Home() {
  const [locale, setLocale] = useState<Locale>('es');
  const { t } = useTranslation(locale);


  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState({ message: '', isVisible: false });

  // New strategic filter states
  const [menuFilter, setMenuFilter] = useState<MenuFilterCategory>('pizzas');
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Upsell modal state
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);


  // State for products
  const [productsState, setProductsState] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart, locale, and fetch menu
  useEffect(() => {
    setCart(cartUtils.getCart());
    setLocale(localeStorage.get());

    // Fetch Menu from API
    const loadMenu = async () => {
      try {
        const remoteProducts = await fetchMenu();
        if (remoteProducts.length > 0) {
          setProductsState(remoteProducts);
        } else {
          // Fallback to static if API empty (for demo continuity if import failed)
          setProductsState(products);
        }
      } catch (e) {
        console.error("API Load failed, using static", e);
        setProductsState(products);
      } finally {
        setIsLoading(false);
      }
    };
    loadMenu();
  }, []);

  // Use productsState instead of imported 'products'
  const displayProducts = productsState;


  // Cambiar idioma
  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    localeStorage.set(newLocale);
  };

  // Category mapping for strategic menu filters
  const categoryMapping: Record<MenuFilterCategory, CategoryType[]> = {
    all: [], // Empty means show all
    pizzas: ['pizzas-tradicionales', 'pizzas-especiales'],
    pastas: ['pastas'],
    lasagnas: ['lasagna'],
    parrilla: ['asados'],
    almuerzos: ['menu-ejecutivo'],
    bebidas: ['bebidas', 'entradas'], // Fallback
    entradas: ['entradas', 'bebidas'], // Merged
  };

  // Ingredient keywords for dietary filtering
  const meatKeywords = ['pollo', 'carne', 'cerdo', 'res', 'jamón', 'tocineta', 'pepperoni', 'chorizo', 'cabano', 'camarón', 'camarones', 'pulpo', 'mejillones', 'mojarra', 'pescado'];

  // Apply menu category filter
  let filteredProducts = displayProducts;

  if (menuFilter !== 'all') {
    const allowedCategories = categoryMapping[menuFilter];
    filteredProducts = filteredProducts.filter(product =>
      allowedCategories.includes(product.category)
    );
  }

  // Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailModalOpen(true);
  };

  const handleAddToCart = (product: Product, size: ProductSize) => {
    const updatedCart = cartUtils.addItem(product, size);
    setCart(updatedCart);
    setToast({ message: `${product.name} ${t('product.added')}`, isVisible: true });

    // Show upsell modal for pizzas and pastas
    const shouldShowUpsell = ['pizzas-tradicionales', 'pizzas-especiales', 'pastas', 'lasagna'].includes(product.category);
    if (shouldShowUpsell) {
      setLastAddedProduct(product);
      setIsUpsellOpen(true);
    }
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
    <div className="min-h-screen">
      {/* Skip to Content Link - Accessibility */}
      <a href="#main-content" className="skip-to-content">
        Saltar al contenido principal
      </a>

      {/* Navbar */}
      <Navbar
        cartItemCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        locale={locale}
        onLocaleChange={handleLocaleChange}
      />

      {/* Main Content - Offset for sidebar on desktop, padding-top for mobile header */}
      <main id="main-content" className="pt-16 md:pt-0 md:ml-[80px]">

        {/* Hero Section - Buddha Pizza Style */}
        <Hero />

        {/* Strategic Category Filter Bar */}
        <CategoryFilterBar
          activeCategory={menuFilter}
          onCategoryChange={setMenuFilter}
          onShowToast={(message) => setToast({ message, isVisible: true })}
        />



        {/* Grid de Productos */}
        <section className="container mx-auto px-4 pt-6 pb-20">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAddToCart={(p) => handleAddToCart(p, p.sizes[0])}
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
      </main>

      {/* Buddha Pizza Product Detail Modal */}
      <Suspense fallback={null}>
        <ProductDetailModal
          product={selectedProduct}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedProduct(null);
          }}
          onAddToCart={(p) => handleAddToCart(p, p.sizes[0])}
        />
      </Suspense>

      {/* Modal de Producto (Original) */}
      <Suspense fallback={null}>
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProduct(null);
          }}
          onAddToCart={handleAddToCart}
        />
      </Suspense>

      {/* Upsell Modal */}
      <Suspense fallback={null}>
        <UpsellModal
          isOpen={isUpsellOpen}
          onClose={() => setIsUpsellOpen(false)}
          suggestedProducts={products.filter(p => p.category === 'bebidas').slice(0, 3)}
          onAddToCart={(product) => handleAddToCart(product, product.sizes[0])}
          mainProductName={lastAddedProduct?.name || ''}
        />
      </Suspense>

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
      <Suspense fallback={null}>
        <ChatBot
          locale={locale}
          onAddToCart={(product) => {
            // Usar el primer tamaño disponible
            handleAddToCart(product, product.sizes[0]);
          }}
        />
      </Suspense>

      {/* Footer */}
      <Footer />
    </div>
  );
}
