'use client';

import { Category, CategoryType } from '@/types';
import { motion } from 'framer-motion';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: CategoryType | 'all';
  onSelectCategory: (category: CategoryType | 'all') => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {/* Botón "Todos" */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSelectCategory('all')}
        className={`
          px-6 py-3 rounded-full font-semibold text-sm
          transition-all duration-300
          ${selectedCategory === 'all'
            ? 'bg-gradient-to-br from-primary to-primary-light text-white shadow-primary'
            : 'bg-white text-text-dark shadow-soft hover:shadow-medium'
          }
        `}
      >
        <span className="mr-2">🍽️</span>
        Todos
      </motion.button>

      {/* Botones de categorías */}
      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(category.id)}
          className={`
            px-6 py-3 rounded-full font-semibold text-sm
            transition-all duration-300
            ${selectedCategory === category.id
              ? 'bg-gradient-to-br from-primary to-primary-light text-white shadow-primary'
              : 'bg-white text-text-dark shadow-soft hover:shadow-medium'
            }
          `}
        >
          <span className="mr-2">{category.icon}</span>
          {category.name}
        </motion.button>
      ))}
    </div>
  );
}
