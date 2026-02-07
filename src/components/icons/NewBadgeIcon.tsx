import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function NewBadgeIcon({
    className = DEFAULT_ICON_CLASS,
    'aria-label': ariaLabel
}: Omit<IconProps, 'variant'>) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            role="img"
            aria-label={ariaLabel || "New"}
        >
            <circle cx="12" cy="12" r="10" fill="#00F0FF" stroke="currentColor" strokeWidth="1.5" />
            <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#000">NEW</text>
        </svg>
    );
}

export default memo(NewBadgeIcon);
