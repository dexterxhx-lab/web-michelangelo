import { memo } from 'react';
import { IconProps, ICON_COLORS, DEFAULT_ICON_CLASS } from './types';

function CheeseIcon({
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
            aria-label={ariaLabel || "Cheese"}
        >
            {/* Cheese wedge with improved texture */}
            <defs>
                <linearGradient id="cheese-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFC107" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#FF9800" stopOpacity="0.3" />
                </linearGradient>
            </defs>

            {/* Main cheese wedge */}
            <path
                d="M4 18L12 4l8 14H4z"
                strokeLinejoin="round"
                fill={variant === 'primary' ? 'url(#cheese-gradient)' : 'none'}
            />

            {/* Cheese holes - varied sizes for realism */}
            <circle cx="9" cy="12" r="1.5" fill={strokeColor} opacity="0.8" />
            <circle cx="14" cy="14" r="1.5" fill={strokeColor} opacity="0.8" />
            <circle cx="11" cy="16" r="1" fill={strokeColor} opacity="0.6" />
            <circle cx="16" cy="11" r="1.2" fill={strokeColor} opacity="0.7" />

            {/* Texture lines */}
            <path
                d="M7 15h3M13 13h2M9 10h2"
                strokeLinecap="round"
                opacity="0.3"
                strokeWidth="1"
            />
        </svg>
    );
}

export default memo(CheeseIcon);
