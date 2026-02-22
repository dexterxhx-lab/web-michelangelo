import { Product, ProductSize, CategoryType, BadgeType } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002/api/v1';
const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || '00000000-0000-0000-0000-000000000001';

// Backend Types (Simplified)
interface BackendVariant {
    name: string;
    price: number;
}

interface BackendItem {
    id: string;
    name: string;
    description: string;
    image_url: string;
    base_price: number;
    ingredients?: string[];
    is_popular?: boolean;
    is_vegetarian?: boolean;
    is_spicy?: boolean;
    badge_text?: string;
    variants: BackendVariant[];
    category_id: string;
}

interface BackendCategory {
    id: string;
    name: string;
    description: string;
    items: BackendItem[];
}

interface MenuResponse {
    tenant_id: string;
    categories: BackendCategory[];
}

// Helpers
const slugify = (text: string): string => {
    return text.toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

const mapCategorySlug = (name: string): CategoryType => {
    // Map backend category names to frontend filtered types
    // This is a naive implementation; ideally backend should return slug
    const slug = slugify(name);
    // Map known slugs to CategoryType
    if (slug.includes('pizza') && slug.includes('tradicional')) return 'pizzas-tradicionales';
    if (slug.includes('pizza') && slug.includes('especial')) return 'pizzas-especiales';
    if (slug.includes('ejecutivo')) return 'menu-ejecutivo';
    if (slug.includes('parrilla') || slug.includes('asado')) return 'asados';
    if (slug.includes('borde')) return 'bordes';
    return slug as CategoryType; // Fallback
};

/**
 * Fetch menu with real-time stock information
 * 
 * Uses /menu/with-stock endpoint to get accurate stock levels
 * and prevent customers from ordering out-of-stock items.
 */
export const fetchMenu = async (): Promise<Product[]> => {
    try {
        // Use /with-stock endpoint for real-time inventory
        const res = await fetch(`${API_URL}/menu/with-stock?tenant_id=${TENANT_ID}`, {
            cache: 'no-store',
        });

        if (!res.ok) {
            console.error('Failed to fetch menu:', res.statusText);
            return [];
        }

        const data: MenuResponse = await res.json();
        const allProducts: Product[] = [];

        data.categories.forEach(cat => {
            const catSlug = mapCategorySlug(cat.name);

            cat.items.forEach(item => {
                // Map Item -> Product
                const sizes: ProductSize[] = item.variants.length > 0
                    ? item.variants.map(v => ({
                        size: v.name.toLowerCase() as any, // 'small' | 'large' | 'unico'
                        price: v.price
                    }))
                    : [{ size: 'unico', price: item.base_price }];

                allProducts.push({
                    id: item.id,
                    name: item.name,
                    description: item.description,
                    image: item.image_url,
                    category: catSlug,
                    sizes: sizes,
                    ingredients: item.ingredients,
                    popular: item.is_popular,
                    vegetarian: item.is_vegetarian,
                    spicy: item.is_spicy,
                    badge: item.badge_text as BadgeType,
                    // Stock information from /with-stock endpoint
                    stock: (item as any).stock_info?.max_units ?? 999,
                    maxProducible: (item as any).stock_info?.max_units ?? 999,
                    isInStock: (item as any).stock_info?.is_in_stock ?? true,
                });
            });
        });

        return allProducts;
    } catch (error) {
        console.error('Error fetching menu:', error);
        return [];
    }
};
