'use client';

import { ReviewStats } from '@/types';
import StarRating from './StarRating';

interface ReviewSummaryProps {
    stats: ReviewStats;
    productName?: string;
}

export default function ReviewSummary({ stats, productName }: ReviewSummaryProps) {
    if (stats.totalReviews === 0) {
        return null;
    }

    const { averageRating, totalReviews, ratingDistribution } = stats;

    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            {/* Overall Rating */}
            <div className="flex items-center gap-6 mb-6">
                <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                        {averageRating.toFixed(1)}
                    </div>
                    <StarRating rating={averageRating} size="lg" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        {totalReviews} {totalReviews === 1 ? 'reseña' : 'reseñas'}
                    </p>
                </div>

                {/* Rating Distribution */}
                <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map(rating => {
                        const count = ratingDistribution[rating as keyof typeof ratingDistribution];
                        const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;

                        return (
                            <div key={rating} className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-12">
                                    {rating} ★
                                </span>
                                <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-yellow-400 transition-all duration-500"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <span className="text-sm text-gray-600 dark:text-gray-400 w-12 text-right">
                                    {count}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Recommendation Badge */}
            {averageRating >= 4.5 && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 text-center">
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">
                        ⭐ Altamente recomendado por nuestros clientes
                    </p>
                </div>
            )}
        </div>
    );
}
