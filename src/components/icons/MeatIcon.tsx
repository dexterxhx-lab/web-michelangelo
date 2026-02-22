import { memo } from 'react';
import { IconProps, ICON_COLORS, DEFAULT_ICON_CLASS } from './types';

function MeatIcon({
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
            aria-label={ariaLabel || "Meat"}
        >
            {/* Premium steak design */}
            <defs>
                <linearGradient id="meat-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#B71C1C" stopOpacity="0.3" />
                </linearGradient>
            </defs>

            {/* Bone/ribs on top */}
            <path
                d="M8 2v6M12 2v6M16 2v6"
                strokeLinecap="round"
                strokeWidth="2"
            />

            {/* Main meat body */}
            <path
                d="M6 8h12c1.1 0 2 .9 2 2v8c0 2.2-1.8 4-4 4H8c-2.2 0-4-1.8-4-4v-8c0-1.1.9-2 2-2z"
                fill={variant === 'primary' ? 'url(#meat-gradient)' : 'none'}
            />

            {/* Grill marks for premium look */}
            <path
                d="M8 14h8M8 17h6"
                strokeLinecap="round"
                strokeWidth="2"
            />

            {/* Additional detail lines */}
            <path
                d="M8 11h8M10 20h4"
                strokeLinecap="round"
                opacity="0.4"
                strokeWidth="1"
            />
        </svg>
    );
}

export default memo(MeatIcon);
