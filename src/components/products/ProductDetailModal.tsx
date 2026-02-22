'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/cart';
import { getProductReviews, getReviewStats } from '@/data/reviews';
import ReviewSummary from '@/components/reviews/ReviewSummary';
import ReviewList from '@/components/reviews/ReviewList';

interface ProductDetailModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
}

type TabType = 'details' | 'reviews';

export default function ProductDetailModal({
    product,
    isOpen,
    onClose,
    onAddToCart,
}: ProductDetailModalProps) {
    const [activeTab, setActiveTab] = useState<TabType>('details');

    if (!product) return null;

    const reviews = getProductReviews(product.id);
    const reviewStats = getReviewStats(product.id);

    const handleAddToCart = () => {
        onAddToCart(product);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full max-w-4xl bg-white dark:bg-gray-900 z-50 overflow-y-auto shadow-2xl"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 flex items-center justify-center transition-colors z-10"
                            aria-label="Cerrar modal"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Content */}
                        <div className="p-8 md:p-12">
                            {/* Product Header */}
                            <div className="grid md:grid-cols-2 gap-8 mb-8">
                                {/* Left Column: Image */}
                                <div className="flex items-center justify-center">
                                    <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
                                        <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-2xl">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                fill
                                                className="object-cover"
                                                sizes="400px"
                                                priority
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column: Basic Info */}
                                <div className="flex flex-col gap-4">
                                    <div>
                                        <h2 className="text-4xl font-condensed font-bold text-black dark:text-white uppercase mb-2">
                                            {product.name}
                                        </h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Masa Tradicional
                                        </p>
                                    </div>

                                    {/* Price */}
                                    <div>
                                        <div className="text-4xl font-bold font-condensed text-black dark:text-white">
                                            {formatPrice(product.sizes[0].price)}
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            (precio por unidad)
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-3 mt-4">
                                        <button
                                            onClick={handleAddToCart}
                                            className="flex-1 h-14 bg-black dark:bg-white text-white dark:text-black font-condensed font-bold text-lg uppercase tracking-wider hover:bg-gray-900 dark:hover:bg-gray-100 transition-colors shadow-lg active:scale-95 transform duration-150 flex items-center justify-between px-6"
                                            aria-label={`Pedir ${product.name}`}
                                        >
                                            <span>PEDIR</span>
                                            <span className="text-2xl" aria-hidden="true">👉</span>
                                        </button>

                                        <div className="w-14 h-14 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-mono text-xl font-bold shadow-lg">
                                            +
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                                <nav className="flex gap-8" aria-label="Tabs de producto">
                                    <button
                                        onClick={() => setActiveTab('details')}
                                        className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'details'
                                                ? 'border-black dark:border-white text-black dark:text-white'
                                                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        Detalles
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('reviews')}
                                        className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 ${activeTab === 'reviews'
                                                ? 'border-black dark:border-white text-black dark:text-white'
                                                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        Reseñas
                                        {reviewStats.totalReviews > 0 && (
                                            <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full text-xs">
                                                {reviewStats.totalReviews}
                                            </span>
                                        )}
                                    </button>
                                </nav>
                            </div>

                            {/* Tab Content */}
                            <div className="min-h-[400px]">
                                {activeTab === 'details' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-6"
                                    >
                                        {/* Description */}
                                        <div>
                                            <h3 className="text-lg font-condensed font-bold uppercase mb-2">
                                                Descripción
                                            </h3>
                                            <p className="text-gray-700 dark:text-gray-300">
                                                {product.description}
                                            </p>
                                        </div>

                                        {/* Ingredients */}
                                        {product.ingredients && (
                                            <div>
                                                <h3 className="text-lg font-condensed font-bold uppercase mb-2">
                                                    Ingredientes
                                                </h3>
                                                <p className="text-gray-700 dark:text-gray-300">
                                                    {product.ingredients.join(', ')}
                                                </p>
                                            </div>
                                        )}

                                        {/* Nutritional Info */}
                                        {product.nutrition && (
                                            <div>
                                                <h3 className="text-lg font-condensed font-bold uppercase mb-3">
                                                    Información Nutricional
                                                </h3>
                                                <div className="space-y-2 font-mono text-sm">
                                                    <div className="flex justify-between items-center border-b border-dotted border-gray-300 dark:border-gray-700 pb-1">
                                                        <span className="text-gray-600 dark:text-gray-400">Calorías</span>
                                                        <span className="font-bold">{product.nutrition.calories} kcal</span>
                                                    </div>
                                                    <div className="flex justify-between items-center border-b border-dotted border-gray-300 dark:border-gray-700 pb-1">
                                                        <span className="text-gray-600 dark:text-gray-400">Carbohidratos</span>
                                                        <span className="font-bold">{product.nutrition.carbs}g</span>
                                                    </div>
                                                    <div className="flex justify-between items-center border-b border-dotted border-gray-300 dark:border-gray-700 pb-1">
                                                        <span className="text-gray-600 dark:text-gray-400">Proteínas</span>
                                                        <span className="font-bold">{product.nutrition.protein}g</span>
                                                    </div>
                                                    <div className="flex justify-between items-center border-b border-dotted border-gray-300 dark:border-gray-700 pb-1">
                                                        <span className="text-gray-600 dark:text-gray-400">Grasas</span>
                                                        <span className="font-bold">{product.nutrition.fat}g</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Size & Weight */}
                                        {product.weight && product.diameter && (
                                            <div className="flex gap-6 text-sm">
                                                <div>
                                                    <span className="text-gray-600 dark:text-gray-400">Peso: </span>
                                                    <span className="font-bold">{product.weight}g</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-600 dark:text-gray-400">Tamaño: </span>
                                                    <span className="font-bold">{product.diameter}cm</span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Footer Info */}
                                        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 space-y-2">
                                            <div className="flex items-center gap-2">
                                                <span>🕐</span>
                                                <span>Horario: Lun-Dom 11:00 - 23:00</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span>💳</span>
                                                <span>Efectivo / Tarjeta</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'reviews' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="space-y-6"
                                    >
                                        {/* Review Summary */}
                                        <ReviewSummary stats={reviewStats} productName={product.name} />

                                        {/* Review List */}
                                        <ReviewList reviews={reviews} productName={product.name} />
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
