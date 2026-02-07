'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { Product } from '@/types';
import Image from 'next/image';
import { formatPrice } from '@/lib/cart';

interface UpsellModalProps {
    isOpen: boolean;
    onClose: () => void;
    suggestedProducts: Product[];
    onAddToCart: (product: Product) => void;
    mainProductName: string;
}

export default function UpsellModal({
    isOpen,
    onClose,
    suggestedProducts,
    onAddToCart,
    mainProductName,
}: UpsellModalProps) {
    const [isAdding, setIsAdding] = useState(false);

    const handleAddProduct = (product: Product) => {
        setIsAdding(true);
        onAddToCart(product);
        setTimeout(() => {
            setIsAdding(false);
            onClose();
        }, 500);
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] rounded-2xl shadow-2xl border border-[#C68E5F]/20 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="relative bg-gradient-to-r from-primary/20 to-secondary/20 p-6 border-b border-[#C68E5F]/20">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                                aria-label="Cerrar"
                            >
                                <X className="w-5 h-5 text-white" />
                            </button>

                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-white">¡Excelente elección!</h3>
                            </div>
                            <p className="text-sm text-gray-300">
                                Has agregado <span className="text-primary font-semibold">{mainProductName}</span> al carrito
                            </p>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <p className="text-white font-medium mb-4">
                                ¿Deseas agregar una bebida para acompañar?
                            </p>

                            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                                {suggestedProducts.map((product) => (
                                    <motion.div
                                        key={product.id}
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-[#2C2C2C] rounded-xl p-3 border border-[#C68E5F]/10 hover:border-[#C68E5F]/30 transition-all cursor-pointer group"
                                    >
                                        <div className="flex gap-3">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    sizes="64px"
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-white text-sm truncate">
                                                    {product.name}
                                                </h4>
                                                <p className="text-xs text-gray-400 line-clamp-1">
                                                    {product.description}
                                                </p>
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className="text-sm font-bold text-primary">
                                                        {formatPrice(product.sizes[0].price)}
                                                    </span>
                                                    <button
                                                        onClick={() => handleAddProduct(product)}
                                                        disabled={isAdding}
                                                        className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                                                    >
                                                        Agregar
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* No thanks button */}
                            <button
                                onClick={onClose}
                                className="w-full mt-4 py-3 text-sm text-gray-400 hover:text-white transition-colors"
                            >
                                No, gracias
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
