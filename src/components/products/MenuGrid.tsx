/**
 * MenuGrid — React Server Component
 *
 * Antigravity Skills:
 * 1. RSC First: fetch de FUDO en servidor (cero JS en el cliente para data)
 * 2. Streaming + Suspense: usa <Suspense fallback={<MenuGridSkeleton />}> desde page.tsx
 * 3. ISR: heredado de menu/page.tsx (revalidate 300s)
 *
 * Falls back to local product data if FUDO_API_URL is not configured.
 *
 * El filtro de categoría viene de searchParams (URL query param) — URL compartible + SEO.
 */
import { fudoService, type FudoProduct } from '@/services/fudo.service'
import { products as localProducts } from '@/data/products'
import { ProductCard } from './ProductCard'

// Map del filtro de URL → categorías de FUDO
const CATEGORY_MAP: Record<string, string[]> = {
    pizzas: ['pizzas-tradicionales', 'pizzas-especiales'],
    lasagna: ['lasagna'],
    pastas: ['pastas'],
    asados: ['asados'],
    'menu-ejecutivo': ['menu-ejecutivo'],
    entradas: ['entradas'],
    bebidas: ['bebidas'],
}

const DEFAULT_CATEGORY = 'pizzas'

async function getMenuProducts(): Promise<FudoProduct[]> {
    if (!process.env.FUDO_API_URL) {
        return localProducts.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description ?? '',
            price: p.sizes?.[0]?.price ?? 0,
            category: p.category,
            available: true,
            stock: undefined,
            image: p.image,
        })) as FudoProduct[]
    }

    try {
        return await fudoService.getProducts()
    } catch (err) {
        console.error('[MenuGrid] FUDO fetch failed, falling back to local data:', err)
        return localProducts.map((p) => ({
            id: p.id,
            name: p.name,
            description: p.description ?? '',
            price: p.sizes?.[0]?.price ?? 0,
            category: p.category,
            available: true,
            stock: undefined,
            image: p.image,
        })) as FudoProduct[]
    }
}

interface MenuGridProps {
    category?: string
}

export async function MenuGrid({ category = DEFAULT_CATEGORY }: MenuGridProps) {
    const allProducts = await getMenuProducts()

    const allowedCategories = CATEGORY_MAP[category] ?? CATEGORY_MAP[DEFAULT_CATEGORY]
    const filtered = allProducts.filter((p) => allowedCategories.includes(p.category))

    if (filtered.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-text-muted gap-3">
                <span className="text-4xl">😔</span>
                <p className="font-display text-xl">Sin productos en esta categoría.</p>
                <p className="font-body text-sm">Prueba otra categoría del menú.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, index) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                />
            ))}
        </div>
    )
}
