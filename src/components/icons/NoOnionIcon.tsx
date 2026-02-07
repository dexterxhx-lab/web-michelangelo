import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function NoOnionIcon({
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
            aria-label={ariaLabel || "No Onion"}
        >
            <circle cx="12" cy="14" r="6" />
            <path d="M12 8V4M10 4h4" strokeLinecap="round" />
            <line x1="4" y1="4" x2="20" y2="20" strokeLinecap="round" stroke="#ff0000" strokeWidth="2" />
        </svg>
    );
}

export default memo(NoOnionIcon);
