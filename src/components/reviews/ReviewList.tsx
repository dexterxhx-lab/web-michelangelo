'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThumbsUp, CheckCircle } from 'lucide-react';
import { Review, ReviewFilter } from '@/types';
import StarRating from './StarRating';

interface ReviewListProps {
    reviews: Review[];
    productName?: string;
}

export default function ReviewList({ reviews, productName }: ReviewListProps) {
    const [filter, setFilter] = useState<ReviewFilter>('all');
    const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());

    // Filter reviews
    const filteredReviews = reviews.filter(review => {
        if (filter === 'all') return true;
        if (filter === 'verified') return review.verified;
        return review.rating === parseInt(filter);
    });

    // Sort by most helpful first
    const sortedReviews = [...filteredReviews].sort((a, b) => b.helpful - a.helpful);

    const toggleExpanded = (reviewId: string) => {
        setExpandedReviews(prev => {
            const newSet = new Set(prev);
            if (newSet.has(reviewId)) {
                newSet.delete(reviewId);
            } else {
                newSet.add(reviewId);
            }
            return newSet;
        });
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Hoy';
        if (diffDays === 1) return 'Ayer';
        if (diffDays < 7) return `Hace ${diffDays} días`;
        if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;

        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (reviews.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">
                    Aún no hay reseñas para este producto. ¡Sé el primero en dejar una!
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all'
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                >
                    Todas ({reviews.length})
                </button>
                <button
                    onClick={() => setFilter('verified')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${filter === 'verified'
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                >
                    <CheckCircle className="w-4 h-4" />
                    Verificadas ({reviews.filter(r => r.verified).length})
                </button>
                {[5, 4, 3, 2, 1].map(rating => {
                    const count = reviews.filter(r => r.rating === rating).length;
                    if (count === 0) return null;
                    return (
                        <button
                            key={rating}
                            onClick={() => setFilter(rating.toString() as ReviewFilter)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${filter === rating.toString()
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                }`}
                        >
                            <StarRating rating={rating} size="sm" />
                            <span>({count})</span>
                        </button>
                    );
                })}
            </div>

            {/* Reviews List */}
            <AnimatePresence mode="popLayout">
                {sortedReviews.map((review) => {
                    const isExpanded = expandedReviews.has(review.id);
                    const isLongComment = review.comment.length > 200;
                    const displayComment = isExpanded || !isLongComment
                        ? review.comment
                        : review.comment.substring(0, 200) + '...';

                    return (
                        <motion.div
                            key={review.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h4 className="font-semibold text-gray-900 dark:text-white">
                                            {review.userName}
                                        </h4>
                                        {review.verified && (
                                            <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                                                <CheckCircle className="w-3 h-3" />
                                                Compra verificada
                                            </span>
                                        )}
                                    </div>
                                    <StarRating rating={review.rating} size="sm" />
                                </div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {formatDate(review.date)}
                                </span>
                            </div>

                            {/* Comment */}
                            <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                                {displayComment}
                            </p>

                            {isLongComment && (
                                <button
                                    onClick={() => toggleExpanded(review.id)}
                                    className="text-primary hover:text-primary-dark text-sm font-medium mb-4"
                                >
                                    {isExpanded ? 'Ver menos' : 'Ver más'}
                                </button>
                            )}

                            {/* Footer */}
                            <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                                <button
                                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                                    aria-label="Marcar como útil"
                                >
                                    <ThumbsUp className="w-4 h-4" />
                                    <span>Útil ({review.helpful})</span>
                                </button>
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>

            {filteredReviews.length === 0 && (
                <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">
                        No hay reseñas que coincidan con este filtro.
                    </p>
                </div>
            )}
        </div>
    );
}
