import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function KidsIcon({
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
            aria-label={ariaLabel || "Kids"}
        >
            <circle cx="12" cy="8" r="4" />
            <circle cx="9" cy="7" r="0.5" fill="currentColor" />
            <circle cx="15" cy="7" r="0.5" fill="currentColor" />
            <path d="M9 9.5c0 1 1 2 3 2s3-1 3-2" strokeLinecap="round" />
            <path d="M6 14c0-2 2-3 6-3s6 1 6 3v7H6v-7z" strokeLinejoin="round" />
        </svg>
    );
}

export default memo(KidsIcon);
