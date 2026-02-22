'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuFilterCategory } from '@/types';

// Icons for menu categories
const PizzaIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
);

const PastaIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 3l-1.67 1.67L18.67 3 17 4.67 15.33 3l-1.66 1.67L12 3l-1.67 1.67L8.67 3 7 4.67 5.33 3 3.67 4.67 2 3v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V3zM11 19H4v-6h7v6zm9 0h-7v-2h7v2zm0-4h-7v-2h7v2zm0-4H4V8h16v3z" />
    </svg>
);

const LasagnaIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 17h20v2H2zm11.84-9.21c.1-.24.16-.51.16-.79 0-1.1-.9-2-2-2s-2 .9-2 2c0 .28.06.55.16.79C6.25 8.6 3.27 11.93 3 16h18c-.27-4.07-3.25-7.4-7.16-8.21z" />
    </svg>
);

const GrillIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.75 7L14 3.25l-10 10V17h3.75l10-10zm2.96-2.96a.996.996 0 0 0 0-1.41L18.37.29a.996.996 0 0 0-1.41 0L15 2.25 18.75 6l1.96-1.96z" />
        <path d="M2 20h20v2H2z" />
    </svg>
);

const LunchIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
    </svg>
);

const DrinkIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 14c0 1.3.84 2.4 2 2.82V22h2v-5.18C8.16 16.4 9 15.3 9 14V6H3v8zm2-6h2v3H5V8zm15.64 1.14l-.94-.95c-.63-.63-1.66-.63-2.3 0l-.94.94c-.63.63-.63 1.65 0 2.28l.71.71c.19.19.19.51 0 .71l-2.83 2.83c-.19.19-.51.19-.71 0l-.71-.71c-.63-.63-1.65-.63-2.28 0l-.94.94c-.63.63-.63 1.66 0 2.3l.95.94c.63.63 1.66.63 2.3 0l.94-.94c.63-.63.63-1.65 0-2.28l-.71-.71c-.19-.19-.19-.51 0-.71l2.83-2.83c.19-.19.51-.19.71 0l.71.71c.63.63 1.65.63 2.28 0l.94-.94c.63-.63.63-1.66 0-2.29z" />
    </svg>
);

const AppetizerIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 21.98c0 .56.45 1.01 1.01 1.01H15c.56 0 1.01-.45 1.01-1.01V21H1v.98zM8.5 8.99C4.75 8.99 1 11 1 15h15c0-4-3.75-6.01-7.5-6.01zM1 17h15v2H1zM18 5V1h-2v4h-5l.23 2h9.56l-1.4 14H18v2h1.72c.84 0 1.53-.65 1.63-1.47L23 5h-5z" />
    </svg>
);

const ClockIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
    </svg>
);

interface CategoryFilterBarProps {
    activeCategory: MenuFilterCategory;
    onCategoryChange: (category: MenuFilterCategory) => void;
    onShowToast?: (message: string) => void;
}

// Helper function to check if we're within lunch hours (Colombia time UTC-5)
function isLunchTime(): boolean {
    const now = new Date();
    // Convert to Colombia time (UTC-5)
    const colombiaOffset = -5 * 60; // -5 hours in minutes
    const localOffset = now.getTimezoneOffset();
    const diff = colombiaOffset - localOffset;
    const colombiaTime = new Date(now.getTime() + diff * 60 * 1000);
    const hour = colombiaTime.getHours();
    return hour >= 11 && hour < 15;
}

interface MenuFilter {
    id: MenuFilterCategory;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    timeRestricted?: {
        start: number;
        end: number;
    };
    badge?: string;
}

export default function CategoryFilterBar({
    activeCategory,
    onCategoryChange,
    onShowToast,
}: CategoryFilterBarProps) {
    const [lunchAvailable, setLunchAvailable] = useState(() => isLunchTime());
    const [currentColombiaHour, setCurrentColombiaHour] = useState(() => {
        // ... same initial state logic ...
        const now = new Date();
        const colombiaOffset = -5 * 60;
        const localOffset = now.getTimezoneOffset();
        const diff = colombiaOffset - localOffset;
        const colombiaTime = new Date(now.getTime() + diff * 60 * 1000);
        return colombiaTime.getHours();
    });

    // Scroll detection for logo visibility
    const [showLogo, setShowLogo] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show logo when scrolled past Hero (approx 400px or based on threshold)
            if (window.scrollY > 300) {
                setShowLogo(true);
            } else {
                setShowLogo(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const checkLunchTime = () => {
            // ... same time check logic ...
            const now = new Date();
            const colombiaOffset = -5 * 60;
            const localOffset = now.getTimezoneOffset();
            const diff = colombiaOffset - localOffset;
            const colombiaTime = new Date(now.getTime() + diff * 60 * 1000);
            setCurrentColombiaHour(colombiaTime.getHours());
            setLunchAvailable(isLunchTime());
        };

        checkLunchTime();
        const interval = setInterval(checkLunchTime, 60000);
        return () => clearInterval(interval);
    }, []);

    const handleCategoryClick = (filter: MenuFilter) => {
        if (filter.timeRestricted && !lunchAvailable) {
            if (onShowToast) {
                const nextAvailable = currentColombiaHour < 11 ? 'hoy a las 11:00 AM' : 'mañana a las 11:00 AM';
                onShowToast(`🍽️ El Menú Ejecutivo estará disponible ${nextAvailable}. ¡Te esperamos!`);
            }
            return;
        }

        if (activeCategory === filter.id) {
            onCategoryChange('all');
        } else {
            onCategoryChange(filter.id);
        }
    };

    // Split filters
    const leftFilters = [
        { id: 'pizzas', label: 'Pizzas', icon: PizzaIcon },
        { id: 'pastas', label: 'Pastas', icon: PastaIcon },
        { id: 'lasagnas', label: 'Lasañas', icon: LasagnaIcon },
    ] as const;

    const rightFilters = [
        { id: 'parrilla', label: 'Parrilla', icon: GrillIcon, badge: '3 Tipos' },
        { id: 'almuerzos', label: 'Almuerzos', icon: LunchIcon, timeRestricted: { start: 11, end: 15 } },
        { id: 'entradas', label: 'Entradas y Bebidas', icon: AppetizerIcon }, // Merged label
    ] as const;

    // Helper to render buttons
    const renderFilterButton = (filter: any) => {
        const Icon = filter.icon;
        const isActive = activeCategory === filter.id;
        const isLunchFilter = filter.id === 'almuerzos';
        const isDisabled = isLunchFilter && !lunchAvailable;

        return (
            <motion.button
                key={filter.id}
                onClick={() => handleCategoryClick(filter as any)}
                disabled={isDisabled}
                className={`
                  relative flex flex-col items-center gap-1 min-w-[70px] md:min-w-[90px]
                  transition-all duration-200 py-2 px-2 md:px-4 rounded-xl group
                  ${isActive
                        ? 'text-primary dark:text-primary'
                        : isDisabled
                            ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed opacity-50'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                    }
                `}
                whileHover={!isDisabled ? { scale: 1.05 } : {}}
                whileTap={!isDisabled ? { scale: 0.95 } : {}}
            >
                <div className={`
                    p-2 rounded-full transition-all duration-300
                    ${isActive ? 'bg-primary/10 dark:bg-primary/20 ring-2 ring-primary/20' : 'group-hover:bg-gray-100 dark:group-hover:bg-gray-800'}
                `}>
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                    {isLunchFilter && (
                        <span className={`absolute top-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-black ${lunchAvailable ? 'bg-green-500' : 'bg-gray-400'}`} />
                    )}
                </div>

                <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">
                    {filter.label}
                </span>

                {filter.badge && (
                    <span className="absolute -top-1 -right-0 bg-secondary text-white text-[7px] px-1.5 py-0.5 rounded-full font-bold shadow-sm">
                        {filter.badge}
                    </span>
                )}

                {isActive && (
                    <motion.div
                        layoutId="activeFilterDot"
                        className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
                    />
                )}
            </motion.button>
        );
    };

    return (
        <div className={`sticky top-0 z-40 transition-all duration-300 ${showLogo ? 'bg-white/95 dark:bg-black/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800' : 'bg-transparent border-none'}`}>
            <div className="container mx-auto">
                <div className="flex items-center justify-start md:justify-center py-2 overflow-x-auto md:overflow-visible scrollbar-hide px-4">
                    {/* All filters - scrollable on mobile, centered on desktop */}
                    <div className="flex items-center gap-2 md:gap-4 min-w-max">
                        {[...leftFilters, ...rightFilters].map(renderFilterButton)}
                    </div>
                </div>

                {/* Lunch Message Mobile/Desktop */}
                <AnimatePresence>
                    {activeCategory === 'almuerzos' && lunchAvailable && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-green-50/50 dark:bg-green-900/10 border-t border-green-100 dark:border-green-800/30"
                        >
                            <div className="text-center py-1 text-xs font-medium text-green-700 dark:text-green-400 flex items-center justify-center gap-2">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                Menú Ejecutivo Disponible (11:00 AM - 3:00 PM)
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
