export interface IconProps {
    className?: string;
    variant?: 'default' | 'primary' | 'secondary';
    'aria-label'?: string;
}

export const ICON_COLORS = {
    default: 'currentColor',
    primary: '#E65100',
    secondary: '#C68E5F'
} as const;

export const DEFAULT_ICON_CLASS = "w-8 h-8";
