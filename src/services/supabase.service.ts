/**
 * Supabase service — exports typed clients for browser and server.
 * Uses env vars; falls back gracefully to avoid crashes during dev.
 */
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_anon_key'
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || 'dummy_service_key'

/** Browser client — RLS enforced (anon key) */
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Server/admin client — bypasses RLS.
 * ONLY use in Server Components, Server Actions, or API routes.
 * NEVER expose in client bundle.
 */
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
})

// ─── Storage helpers ──────────────────────────────────────────────────────────

const PRODUCT_IMAGES_BUCKET = 'product-images'

/**
 * Get public URL for a product image stored in Supabase Storage.
 * Convention: filename starts with fudo_product_id (e.g., "pizza-michelangelo-v2.png")
 */
export function getProductImageUrl(fudoProductId: string): string | null {
    const { data } = supabaseAdmin.storage
        .from(PRODUCT_IMAGES_BUCKET)
        .getPublicUrl(`${fudoProductId}.png`)
    return data?.publicUrl ?? null
}

// ─── Database helpers (will grow with schema in Fase 2+) ─────────────────────

export type OrderStatus =
    | 'pending_payment'
    | 'paid'
    | 'pending_fudo'
    | 'confirmed'
    | 'preparing'
    | 'ready'
    | 'delivered'
    | 'cancelled'

export interface DbOrder {
    id: string
    customer_id?: string
    session_id?: string
    items: unknown[]
    total: number
    status: OrderStatus
    fudo_order_id?: string
    created_at: string
    updated_at: string
}
