/**
 * sync-rag.ts — Sync del menú FUDO a pgvector
 *
 * Implementación directa con OpenAI SDK + Supabase. Sin LangChain.
 *
 * Pipeline:
 * FUDO products → text → OpenAI embeddings → Supabase upsert
 *
 * Uso: npx tsx scripts/sync-rag.ts
 */

import OpenAI from 'openai'
import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

interface FudoProductRaw {
    id: string
    name: string
    description?: string
    price: number
    category: string
    available: boolean
    stock?: number
    tags?: string[]
}

function productToText(p: FudoProductRaw): string {
    const status = !p.available
        ? 'No disponible'
        : p.stock === 0 ? 'Agotado'
            : p.stock !== undefined && p.stock <= 3 ? `Últimas ${p.stock} unidades`
                : 'Disponible'

    return [
        `Producto: ${p.name}`,
        `Categoría: ${p.category}`,
        `Precio: $${p.price.toLocaleString('es-CO')} COP`,
        p.description ? `Descripción: ${p.description}` : null,
        `Disponibilidad: ${status}`,
        p.tags?.length ? `Etiquetas: ${p.tags.join(', ')}` : null,
    ].filter(Boolean).join('. ')
}

async function fetchProducts(): Promise<FudoProductRaw[]> {
    const BASE = process.env.FUDO_API_URL
    const KEY = process.env.FUDO_API_KEY

    if (!BASE || !KEY) {
        console.warn('→ FUDO_API_URL not set, using mock data')
        return [
            { id: 'p1', name: 'Pizza Margherita', description: 'Tomate, mozzarella, albahaca', price: 35000, category: 'pizzas-tradicionales', available: true, tags: ['vegetariana', 'clásica'] },
            { id: 'p2', name: 'Pizza Pepperoni', description: 'Pepperoni, mozzarella, tomate', price: 42000, category: 'pizzas-tradicionales', available: true, tags: ['popular'] },
            { id: 'p3', name: 'Lasaña Boloñesa', description: 'Ragú de res, bechamel, pasta fresca, parmesano', price: 38000, category: 'lasagna', available: true },
            { id: 'p4', name: 'Fettuccine Alfredo', description: 'Crema, mantequilla, parmesano', price: 32000, category: 'pastas', available: true },
            { id: 'p5', name: 'Pizza Cuatro Quesos', description: 'Mozzarella, gorgonzola, provolone, parmesano', price: 45000, category: 'pizzas-especiales', available: false },
        ]
    }

    const res = await fetch(`${BASE}/products`, { headers: { Authorization: `Bearer ${KEY}` } })
    if (!res.ok) throw new Error(`FUDO ${res.status}`)
    return res.json() as Promise<FudoProductRaw[]>
}

async function syncRAG() {
    console.log('🚀 sync-rag starting...')

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
        throw new Error('Missing Supabase env vars in .env.local')
    }
    if (!process.env.OPENAI_API_KEY) {
        throw new Error('Missing OPENAI_API_KEY in .env.local')
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY)

    const products = await fetchProducts()
    console.log(`📦 ${products.length} products to embed`)

    // Embed in batches of 20 (API limit)
    const BATCH = 20
    for (let i = 0; i < products.length; i += BATCH) {
        const batch = products.slice(i, i + BATCH)
        const texts = batch.map(productToText)

        const embeddingRes = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: texts,
        })

        const rows = batch.map((p, j) => ({
            fudo_product_id: p.id,
            content: texts[j],
            embedding: embeddingRes.data[j].embedding,
            metadata: { name: p.name, price: p.price, category: p.category, available: p.available },
            synced_at: new Date().toISOString(),
        }))

        const { error } = await supabase
            .from('product_embeddings')
            .upsert(rows, { onConflict: 'fudo_product_id' })

        if (error) throw new Error(`Supabase upsert error: ${error.message}`)
        console.log(`  ✅ Batch ${Math.floor(i / BATCH) + 1}: ${batch.length} products synced`)
    }

    console.log(`✅ Done! ${products.length} products synced to pgvector`)
}

syncRAG().catch((err) => { console.error('❌', err); process.exit(1) })
