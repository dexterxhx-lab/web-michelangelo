/**
 * MenuGrid — React Server Component
 * Fetches products from FUDO on the SERVER (zero client JS for data fetching).
 * Skill: React Server Components (RSCs) First — Antigravity normativa obligatoria.
 *
 * Falls back to local product data if FUDO_API_URL is not configured.
 */
import { fudoService, type FudoProduct } from '@/services/fudo.service'
import ProductCard from './ProductCard'
import { products as localProducts } from '@/data/products'

async function getMenuProducts(): Promise<FudoProduct[]> {
    // Use FUDO if configured, else fall back to local data for dev
    if (!process.env.FUDO_API_URL) {
        // Map local product format to FudoProduct shape for dev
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

export async function MenuGrid() {
    const products = await getMenuProducts()

    if (products.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="font-body text-text-muted text-lg">No hay productos disponibles.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
                <ProductCard
                    key={product.id}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    product={product as any}
                    index={index}
                    // TODO: Phase 2 — replace with Zustand useCartStore actions + new ProductCard API
                    onClick={() => { }}
                    onAddToCart={() => { }}
                />
            ))}
        </div>
    )
}
