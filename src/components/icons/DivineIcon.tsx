import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function DivineIcon({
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
            aria-label={ariaLabel || "Divine"}
        >
            <path d="M12 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6l2-6z" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" />
            <circle cx="12" cy="12" r="1.5" fill="#00F0FF" />
        </svg>
    );
}

export default memo(DivineIcon);
