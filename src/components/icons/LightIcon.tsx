import { memo } from 'react';
import { IconProps, DEFAULT_ICON_CLASS } from './types';

function LightIcon({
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
            aria-label={ariaLabel || "Light"}
        >
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
            <circle cx="12" cy="12" r="4" />
        </svg>
    );
}

export default memo(LightIcon);
