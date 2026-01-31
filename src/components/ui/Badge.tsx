import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'popular' | 'vegetarian' | 'spicy';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-white/95 text-primary',
    popular: 'bg-secondary text-text-dark',
    vegetarian: 'bg-accent/20 text-accent',
    spicy: 'bg-red-100 text-red-600'
  };

  return (
    <span className={`
      inline-flex items-center gap-1
      backdrop-blur-md px-3 py-1.5 rounded-full 
      text-xs font-semibold shadow-sm
      ${variants[variant]} ${className}
    `}>
      {children}
    </span>
  );
}
