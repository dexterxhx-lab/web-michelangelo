import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function SeaIcon({
    className = DEFAULT_ICON_CLASS,
    'aria-label': ariaLabel
}: Omit<IconProps, 'variant'>) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            role="img"
            aria-label={ariaLabel || "Sea"}
        >
            <path d="M12 2C8 2 5 5 5 9c0 2 1 4 2 5l5 8 5-8c1-1 2-3 2-5 0-4-3-7-7-7z" />
            <circle cx="12" cy="9" r="2" />
            <path d="M8 9c0-2 1.5-4 4-4" strokeLinecap="round" />
        </svg>
    );
}

export default memo(SeaIcon);
