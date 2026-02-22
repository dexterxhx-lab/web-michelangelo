'use client';

import { motion } from 'framer-motion';
import { BadgeType } from '@/types';
import { FireIcon, StarIcon, SparklesIcon } from '@heroicons/react/24/solid';

interface ProductBadgeProps {
    type: BadgeType;
    className?: string;
}

const badgeConfig: Record<BadgeType, {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    bgColor: string;
    textColor: string;
}> = {
    'best-seller': {
        label: 'Más Vendido',
        icon: FireIcon,
        bgColor: 'bg-gradient-to-r from-orange-500 to-red-500',
        textColor: 'text-white',
    },
    'top-rated': {
        label: '5.0★',
        icon: StarIcon,
        bgColor: 'bg-gradient-to-r from-yellow-400 to-amber-500',
        textColor: 'text-black',
    },
    'new': {
        label: 'Nuevo',
        icon: SparklesIcon,
        bgColor: 'bg-gradient-to-r from-orange-500 to-amber-500',
        textColor: 'text-white',
    },
    'chef-special': {
        label: 'Especial',
        icon: SparklesIcon,
        bgColor: 'bg-gradient-to-r from-purple-500 to-pink-500',
        textColor: 'text-white',
    },
    'limited': {
        label: 'Limitado',
        icon: SparklesIcon,
        bgColor: 'bg-gradient-to-r from-red-600 to-rose-600',
        textColor: 'text-white',
    },
};

export default function ProductBadge({ type, className = '' }: ProductBadgeProps) {
    const config = badgeConfig[type];
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className={`
        absolute top-2 left-2 z-10
        flex items-center gap-1.5
        px-3 py-1.5 rounded-full
        ${config.bgColor} ${config.textColor}
        text-xs font-bold uppercase tracking-wide
        shadow-lg backdrop-blur-sm
        ${className}
      `}
            aria-label={`Badge: ${config.label}`}
        >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{config.label}</span>
        </motion.div>
    );
}
