export type CategoryType = 'menu-ejecutivo' | 'asados' | 'entradas' | 'lasagna' | 'pastas' | 'pizzas-tradicionales' | 'pizzas-especiales' | 'bordes' | 'bebidas';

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
