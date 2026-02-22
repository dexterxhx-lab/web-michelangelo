'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
    rating: number; // 0-5, can be decimal like 4.5
    maxRating?: number;
    size?: 'sm' | 'md' | 'lg';
    showNumber?: boolean;
    interactive?: boolean;
    onRatingChange?: (rating: number) => void;
}

export default function StarRating({
    rating,
    maxRating = 5,
    size = 'md',
    showNumber = false,
    interactive = false,
    onRatingChange
}: StarRatingProps) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-5 h-5',
        lg: 'w-6 h-6'
    };

    const textSizeClasses = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg'
    };

    const handleStarClick = (starRating: number) => {
        if (interactive && onRatingChange) {
            onRatingChange(starRating);
        }
    };

    return (
        <div className="flex items-center gap-1">
            {[...Array(maxRating)].map((_, index) => {
                const starValue = index + 1;
                const fillPercentage = Math.min(Math.max((rating - index) * 100, 0), 100);

                return (
                    <button
                        key={index}
                        onClick={() => handleStarClick(starValue)}
                        disabled={!interactive}
                        className={`relative ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
                        aria-label={`${starValue} ${starValue === 1 ? 'estrella' : 'estrellas'}`}
                        type="button"
                    >
                        {/* Background star (empty) */}
                        <Star
                            className={`${sizeClasses[size]} text-gray-300`}
                            fill="none"
                            strokeWidth={1.5}
                        />

                        {/* Foreground star (filled) */}
                        <div
                            className="absolute inset-0 overflow-hidden"
                            style={{ width: `${fillPercentage}%` }}
                        >
                            <Star
                                className={`${sizeClasses[size]} text-yellow-400`}
                                fill="currentColor"
                                strokeWidth={1.5}
                            />
                        </div>
                    </button>
                );
            })}

            {showNumber && (
                <span className={`ml-1 font-medium text-gray-700 dark:text-gray-300 ${textSizeClasses[size]}`}>
                    {rating.toFixed(1)}
                </span>
            )}
        </div>
    );
}
