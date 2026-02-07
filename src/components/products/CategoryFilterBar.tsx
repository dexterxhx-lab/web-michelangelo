'use client';

import { motion } from 'framer-motion';
import {
    SeaIcon,
    MeatIcon,
    VegetarianIcon,
    CheeseIcon,
    SpicyIcon,
    LightIcon,
    KidsIcon,
    NoOnionIcon,
    NoOlivesIcon,
    NoMushroomsIcon,
    NewBadgeIcon,
    DivineIcon,
} from '@/components/icons';

export type CategoryType = 'all' | 'sea' | 'meat' | 'vegetarian' | 'cheese';
export type TagType = 'spicy' | 'light' | 'kids' | 'no-onion' | 'no-olives' | 'no-mushrooms' | 'new' | 'divine';

interface FilterItem {
    id: CategoryType | TagType | 'all';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    type: 'category' | 'tag';
}

const filters: FilterItem[] = [
    { id: 'sea', label: 'Mariscos', icon: SeaIcon, type: 'category' },
    { id: 'meat', label: 'Carnes', icon: MeatIcon, type: 'category' },
    { id: 'vegetarian', label: 'Vegetariana', icon: VegetarianIcon, type: 'category' },
    { id: 'cheese', label: 'Quesos', icon: CheeseIcon, type: 'category' },
    { id: 'spicy', label: 'Picante', icon: SpicyIcon, type: 'tag' },
    { id: 'light', label: 'Ligera', icon: LightIcon, type: 'tag' },
    { id: 'kids', label: 'Para Niños', icon: KidsIcon, type: 'tag' },
    { id: 'no-onion', label: 'Sin Cebolla', icon: NoOnionIcon, type: 'tag' },
    { id: 'no-olives', label: 'Sin Aceitunas', icon: NoOlivesIcon, type: 'tag' },
    { id: 'no-mushrooms', label: 'Sin Champiñones', icon: NoMushroomsIcon, type: 'tag' },
    { id: 'new', label: 'Nuevo', icon: NewBadgeIcon, type: 'tag' },
    { id: 'divine', label: 'Divina', icon: DivineIcon, type: 'tag' },
];

interface CategoryFilterBarProps {
    activeCategory: CategoryType;
    activeTags: TagType[];
    onCategoryChange: (category: CategoryType) => void;
    onTagToggle: (tag: TagType) => void;
}

export default function CategoryFilterBar({
    activeCategory,
    activeTags,
    onCategoryChange,
    onTagToggle,
}: CategoryFilterBarProps) {
    const handleFilterClick = (filter: FilterItem) => {
        if (filter.type === 'category') {
            onCategoryChange(filter.id as CategoryType);
        } else {
            onTagToggle(filter.id as TagType);
        }
    };

    const isActive = (filter: FilterItem) => {
        if (filter.type === 'category') {
            return activeCategory === filter.id;
        } else {
            return activeTags.includes(filter.id as TagType);
        }
    };

    return (
        <div className="sticky top-[80px] z-30 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 py-4">
            <div className="container mx-auto px-4">
                <div className="flex gap-6 overflow-x-auto scrollbar-hide">
                    {filters.map((filter) => {
                        const Icon = filter.icon;
                        const active = isActive(filter);

                        return (
                            <motion.button
                                key={filter.id}
                                onClick={() => handleFilterClick(filter)}
                                className={`
                  flex flex-col items-center gap-2 min-w-[80px] group
                  transition-all duration-200
                  ${active ? 'text-black dark:text-white' : 'text-gray-500 dark:text-gray-400'}
                `}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Icon className={`w-8 h-8 transition-transform ${active ? 'scale-110' : ''}`} />
                                <span className={`
                  text-xs font-condensed uppercase tracking-wide whitespace-nowrap
                  ${active ? 'font-bold' : 'font-normal'}
                `}>
                                    {filter.label}
                                </span>
                                {active && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className="h-0.5 w-full bg-black dark:bg-white rounded-full"
                                        initial={false}
                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
