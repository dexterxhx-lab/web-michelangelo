/**
 * FUDO API Service
 * Fuente de verdad del inventario. Cacheado 5 min vía Next.js fetch revalidation.
 *
 * Skill: project-development — pipeline discreto, idempotente, con interfaces estrictas.
 */
import { api } from './apiClient'

const FUDO_BASE = process.env.FUDO_API_URL ?? ''
const FUDO_KEY = process.env.FUDO_API_KEY ?? ''

function fudoHeaders(): HeadersInit {
    return {
        Authorization: `Bearer ${FUDO_KEY}`,
        'X-Fudo-Version': '2024-01',
    }
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FudoProductSize {
    id: string
    name: string
    price: number
}

export interface FudoProduct {
    id: string
    name: string
    description?: string
    price: number
    category: string
    available: boolean
    stock?: number
    image?: string
    sizes?: FudoProductSize[]
    tags?: string[]
}

export interface FudoOrderItem {
    product_id: string
    quantity: number
    size_id?: string
    notes?: string
}

export interface FudoOrder {
    id: string
    status: string
    items: FudoOrderItem[]
    total: number
    created_at: string
}

export interface FudoOrderRequest {
    items: FudoOrderItem[]
    customer_name?: string
    customer_phone?: string
    customer_email?: string
    delivery_address?: string
    notes?: string
}

// ─── Service ─────────────────────────────────────────────────────────────────

export const fudoService = {
    /**
     * Fetch all available products.
     * Uses Next.js RSC cache (5 min revalidation) — server-side only.
     */
    getProducts: (): Promise<FudoProduct[]> =>
        api.get<FudoProduct[]>(`${FUDO_BASE}/products`, {
            headers: fudoHeaders(),
            ...({ next: { revalidate: 300 } } as object),
        }),

    /**
     * Get a single product by ID (always fresh — used for stock check at add-to-cart).
     */
    getProduct: (id: string): Promise<FudoProduct> =>
        api.get<FudoProduct>(`${FUDO_BASE}/products/${id}`, {
            headers: fudoHeaders(),
            ...({ cache: 'no-store' } as object),
        }),

    /**
     * Create an order in FUDO. Called by the BullMQ worker (Fase 3).
     */
    createOrder: (body: FudoOrderRequest): Promise<FudoOrder> =>
        api.post<FudoOrder>(`${FUDO_BASE}/orders`, body, {
            headers: fudoHeaders(),
        }),
}
