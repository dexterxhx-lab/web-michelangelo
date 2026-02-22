export type CategoryType = 'menu-ejecutivo' | 'asados' | 'entradas' | 'lasagna' | 'pastas' | 'pizzas-tradicionales' | 'pizzas-especiales' | 'bordes' | 'bebidas';

// Nuevas categorías de filtro (estrategia de venta)
export type MenuFilterCategory =
  | 'all'           // Todos
  | 'pizzas'        // Todas las pizzas
  | 'pastas'        // Pastas
  | 'lasagnas'      // Lasañas
  | 'parrilla'      // Asados/Parrilla
  | 'almuerzos'     // Menú ejecutivo (11am-3pm)
  | 'bebidas'       // Bebidas
  | 'entradas';     // Entradas

// Filtros dietéticos
export type DietaryFilter =
  | 'all'           // Sin filtro
  | 'vegetarian'    // Solo vegetales
  | 'no-vegetarian';// Sin vegetales (con proteína)

export type BadgeType =
  | 'best-seller'    // Más vendido
  | 'top-rated'      // 5.0⭐
  | 'new'            // Nuevo
  | 'chef-special'   // Especial del chef
  | 'limited';       // Edición limitada

export interface ProductSize {
  size: 'small' | 'large' | 'unico';
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  sizes: ProductSize[];
  image: string;
  category: CategoryType;
  ingredients?: string[];
  popular?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
  // Buddha Pizza style fields
  productCategory?: 'sea' | 'meat' | 'vegetarian' | 'cheese';
  tags?: ('spicy' | 'light' | 'kids' | 'no-onion' | 'no-olives' | 'no-mushrooms' | 'new' | 'divine')[];
  nutrition?: {
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
  };
  weight?: number; // grams
  diameter?: number; // cm
  // Popularity badges
  badge?: BadgeType;
  ordersToday?: number;
  // Stock information from /with-stock endpoint
  stock?: number;
  maxProducible?: number;
  isInStock?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: ProductSize;
  quantity: number;
  id: string; // product.id + size
}

export interface Category {
  id: CategoryType;
  name: string;
  icon: string;
  description: string;
}

// Review System Types
export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string; // ISO date
  verified: boolean; // Verified purchase
  helpful: number; // Number of people who found it helpful
  images?: string[]; // Optional customer photos
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export type ReviewFilter = 'all' | '5' | '4' | '3' | '2' | '1' | 'verified';

