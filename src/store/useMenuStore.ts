import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface MenuState {
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
}

export const useMenuStore = create<MenuState>()(
    persist(
        (set) => ({
            selectedCategory: 'Pizzas',
            setSelectedCategory: (category) => set({ selectedCategory: category }),
        }),
        { name: 'michelangelo-menu-storage' }
    )
);
