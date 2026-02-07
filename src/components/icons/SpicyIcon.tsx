import { memo } from 'react';
import { IconProps, ICON_COLORS, DEFAULT_ICON_CLASS } from './types';

function SpicyIcon({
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
            aria-label={ariaLabel || "Spicy"}
        >
            {/* Flame shape with gradient effect */}
            <defs>
                <linearGradient id="spicy-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FF6F00" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#E65100" stopOpacity="1" />
                </linearGradient>
            </defs>

            {/* Main flame body */}
            <path
                d="M8 2c0 2-1 3-2 4-1 1-2 2-2 4 0 3 2 5 5 6v6h2v-6c3-1 5-3 5-6 0-2-1-3-2-4-1-1-2-2-2-4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill={variant === 'primary' ? 'url(#spicy-gradient)' : 'none'}
                fillOpacity="0.2"
            />

            {/* Flame accent */}
            <path
                d="M12 2c1 0 2 1 3 2"
                strokeLinecap="round"
                strokeWidth="2"
            />

            {/* Heat waves */}
            <path
                d="M10 8c.5-.5 1-1 2-1s1.5.5 2 1"
                strokeLinecap="round"
                opacity="0.6"
            />
        </svg>
    );
}

export default memo(SpicyIcon);
