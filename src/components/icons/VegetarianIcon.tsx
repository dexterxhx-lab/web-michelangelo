import { memo } from 'react';
import { IconProps, ICON_COLORS, DEFAULT_ICON_CLASS } from './types';

function VegetarianIcon({
    className = DEFAULT_ICON_CLASS,
    variant = 'default',
    'aria-label': ariaLabel
}: IconProps) {
    const strokeColor = ICON_COLORS[variant];

    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.5"
            role="img"
            aria-label={ariaLabel || "Vegetarian"}
        >
            {/* Modern leaf design */}
            <defs>
                <linearGradient id="leaf-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity="0.2" />
                </linearGradient>
            </defs>

            {/* Main stem */}
            <path
                d="M12 22V8"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
            />

            {/* Leaf top */}
            <path
                d="M12 8c-3 0-5-2-5-5h10c0 3-2 5-5 5z"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={variant === 'primary' ? 'url(#leaf-gradient)' : 'none'}
            />

            {/* Leaf veins */}
            <path
                d="M12 3v5M9.5 4.5l2.5 2M14.5 4.5l-2.5 2"
                strokeLinecap="round"
                opacity="0.5"
                strokeWidth="1"
            />

            {/* Side leaves */}
            <path
                d="M8 12c-1 1-2 3-2 5 0 2.2 1.8 4 4 4M16 12c1 1 2 3 2 5 0 2.2-1.8 4-4 4"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default memo(VegetarianIcon);
