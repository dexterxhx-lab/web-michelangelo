'use client';

/**
 * page.tsx — Home page (legacy, en transición)
 *
 * Este archivo es el punto de entrada actual mientras migramos a /menu RSC.
 * Refactored: Navbar y CartDrawer removidos (ahora en layout.tsx global).
 * El carrito usa useCartStore en lugar de cartUtils.
 *
 * TODO Fase 2: Redirigir a /menu cuando MenuGrid RSC esté completo.
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { CategoryType, Product, ProductSize, MenuFilterCategory } from '@/types';
import { categories, products } from '@/data/products';
import { Locale, localeStorage, useTranslation } from '@/lib/i18n';
import { fetchMenu } from '@/lib/api';
import Hero from '@/components/layout/Hero';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/products/ProductCard';
import Toast from '@/components/ui/Toast';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import CategoryFilterBar from '@/components/products/CategoryFilterBar';
import { useCartStore } from '@/store/cart.store';

const ChatBot = lazy(() => import('@/components/chat/ChatBot'));
const ProductModal = lazy(() => import('@/components/products/ProductModal'));
const ProductDetailModal = lazy(() => import('@/components/products/ProductDetailModal'));
const UpsellModal = lazy(() => import('@/components/cart/UpsellModal'));

export default function Home() {
  const [locale, setLocale] = useState<Locale>('es');
  const { t } = useTranslation(locale);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', isVisible: false });
  const [menuFilter, setMenuFilter] = useState<MenuFilterCategory>('pizzas');
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const [productsState, setProductsState] = useState<Product[]>([]);

  // Zustand cart store
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    setLocale(localeStorage.get());
    const loadMenu = async () => {
      try {
        const remoteProducts = await fetchMenu();
        setProductsState(remoteProducts.length > 0 ? remoteProducts : products);
      } catch {
        setProductsState(products);
      }
    };
    loadMenu();
  }, []);

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    localeStorage.set(newLocale);
  };

  const categoryMapping: Record<MenuFilterCategory, CategoryType[]> = {
    all: [],
    pizzas: ['pizzas-tradicionales', 'pizzas-especiales'],
    pastas: ['pastas'],
    lasagnas: ['lasagna'],
    parrilla: ['asados'],
    almuerzos: ['menu-ejecutivo'],
    bebidas: ['bebidas', 'entradas'],
    entradas: ['entradas', 'bebidas'],
  };

  let filteredProducts = productsState;
  if (menuFilter !== 'all') {
    const allowedCategories = categoryMapping[menuFilter];
    filteredProducts = filteredProducts.filter((p) => allowedCategories.includes(p.category));
  }

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailModalOpen(true);
  };

  const handleAddToCart = (product: Product, size: ProductSize) => {
    // Use Zustand store instead of cartUtils
    addItem({
      id: `${product.id}-${size.size}`,
      fudo_product_id: product.id,
      name: product.name,
      price: size.price,
      image: product.image,
      size: size.size,
      category: product.category,
    });
    setToast({ message: `${product.name} agregado`, isVisible: true });

    const shouldShowUpsell = ['pizzas-tradicionales', 'pizzas-especiales', 'pastas', 'lasagna'].includes(product.category);
    if (shouldShowUpsell) {
      setLastAddedProduct(product);
      setIsUpsellOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 px-4 py-2 bg-primary text-bg-main rounded-lg">
        Saltar al contenido principal
      </a>

      <main id="main-content" className="pt-16 md:pt-0">
        <Hero />
        <CategoryFilterBar
          activeCategory={menuFilter}
          onCategoryChange={setMenuFilter}
          onShowToast={(message) => setToast({ message, isVisible: true })}
        />

        <section className="container mx-auto px-4 pt-6 pb-20">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              // Use legacy ProductCard interface for now — Phase 2 will convert to FudoProduct
              <Suspense key={product.id} fallback={null}>
                {/* ProductCard v2 — Zustand handles cart internally, no prop drilling */}
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                <ProductCard product={product as any} index={index} />
              </Suspense>
            ))}
          </motion.div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-xl text-text-muted">No hay productos en esta categoría</p>
            </div>
          )}
        </section>
      </main>

      <Suspense fallback={null}>
        <ProductDetailModal
          product={selectedProduct}
          isOpen={isDetailModalOpen}
          onClose={() => { setIsDetailModalOpen(false); setSelectedProduct(null); }}
          onAddToCart={(p) => handleAddToCart(p, p.sizes[0])}
        />
      </Suspense>
      <Suspense fallback={null}>
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => { setIsModalOpen(false); setSelectedProduct(null); }}
          onAddToCart={handleAddToCart}
        />
      </Suspense>
      <Suspense fallback={null}>
        <UpsellModal
          isOpen={isUpsellOpen}
          onClose={() => setIsUpsellOpen(false)}
          suggestedProducts={products.filter((p) => p.category === 'bebidas').slice(0, 3)}
          onAddToCart={(product) => handleAddToCart(product, product.sizes[0])}
          mainProductName={lastAddedProduct?.name || ''}
        />
      </Suspense>

      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
      <WhatsAppButton />
      <Suspense fallback={null}>
        <ChatBot />
      </Suspense>
      <Footer />
    </div>
  );
}
