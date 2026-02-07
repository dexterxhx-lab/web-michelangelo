'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/cart';

interface ProductDetailModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({
    product,
    isOpen,
    onClose,
    onAddToCart,
}: ProductDetailModalProps) {
    if (!product) return null;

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
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Content */}
                        <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
                            {/* Left Column: Image */}
                            <div className="flex items-center justify-center">
                                <div className="relative w-[400px] h-[400px] md:w-[500px] md:h-[500px]">
                                    <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-2xl">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                            sizes="500px"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Information */}
                            <div className="flex flex-col gap-6">
                                {/* Header */}
                                <div>
                                    <h2 className="text-4xl font-condensed font-bold text-black dark:text-white uppercase mb-2">
                                        {product.name}
                                    </h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Masa Tradicional
                                    </p>
                                </div>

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
                                <div>
                                    <h3 className="text-lg font-condensed font-bold uppercase mb-2">
                                        Ingredientes
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-300">
                                        {product.description}
                                    </p>
                                </div>

                                {/* Nutritional Info (if available) */}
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

                                {/* Price */}
                                <div className="mt-4">
                                    <div className="text-4xl font-bold font-condensed text-black dark:text-white">
                                        {formatPrice(product.sizes[0].price)}
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        (precio por unidad)
                                    </p>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 mt-6">
                                    <button
                                        onClick={handleAddToCart}
                                        className="flex-1 h-14 bg-black dark:bg-white text-white dark:text-black font-condensed font-bold text-lg uppercase tracking-wider hover:bg-gray-900 dark:hover:bg-gray-100 transition-colors shadow-lg active:scale-95 transform duration-150 flex items-center justify-between px-6"
                                    >
                                        <span>PEDIR</span>
                                        <span className="text-2xl">👉</span>
                                    </button>

                                    <div className="w-14 h-14 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-mono text-xl font-bold shadow-lg">
                                        +
                                    </div>
                                </div>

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
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
