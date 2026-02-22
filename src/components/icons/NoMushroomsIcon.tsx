import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function NoMushroomsIcon({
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
            aria-label={ariaLabel || "No Mushrooms"}
        >
            <path d="M12 11c-4 0-7-2-7-5 0-2 3-4 7-4s7 2 7 4c0 3-3 5-7 5z" />
            <path d="M10 11v9h4v-9" strokeLinejoin="round" />
            <line x1="4" y1="4" x2="20" y2="20" strokeLinecap="round" stroke="#ff0000" strokeWidth="2" />
        </svg>
    );
}

export default memo(NoMushroomsIcon);
