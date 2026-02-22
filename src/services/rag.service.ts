/**
 * RAG Service — Búsqueda semántica de productos con pgvector
 *
 * Implementación directa con OpenAI SDK + Supabase RPC.
 * Sin dependencia de LangChain (evita conflictos de peer deps).
 *
 * Pipeline:
 * 1. query → OpenAI text-embedding-3-small → vector[1536]
 * 2. vector → Supabase RPC match_products → documentos similares
 *
 * Antigravity: singleton embeddings client, graceful degradation.
 */

import OpenAI from 'openai'
import { createClient } from '@supabase/supabase-js'

let _openai: OpenAI | null = null

function getOpenAI(): OpenAI {
    if (!_openai) _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! })
    return _openai
}

export interface RAGContext {
    content: string
    similarity: number
    metadata: {
        fudo_product_id?: string
        name?: string
        price?: number
        category?: string
        available?: boolean
    }
}

/**
 * Genera embedding de un texto con OpenAI text-embedding-3-small (1536 dims).
 */
async function embed(text: string): Promise<number[]> {
    const response = await getOpenAI().embeddings.create({
        model: 'text-embedding-3-small',
        input: text,
    })
    return response.data[0].embedding
}

/**
 * Busca los N productos más relevantes para una consulta.
 * Llama a la función match_products en Supabase pgvector.
 */
export async function searchProducts(
    query: string,
    limit = 4,
    threshold = 0.5
): Promise<RAGContext[]> {
    if (!process.env.OPENAI_API_KEY) {
        console.warn('[RAG] OPENAI_API_KEY not set — no RAG context')
        return []
    }
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.warn('[RAG] NEXT_PUBLIC_SUPABASE_URL not set — no RAG context')
        return []
    }

    try {
        const embedding = await embed(query)

        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL,
            process.env.SUPABASE_SERVICE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )

        const { data, error } = await supabase.rpc('match_products', {
            query_embedding: embedding,
            match_threshold: threshold,
            match_count: limit,
        })

        if (error) {
            console.error('[RAG] match_products RPC error:', error.message)
            return []
        }

        return (data as Array<{
            fudo_product_id: string
            content: string
            metadata: RAGContext['metadata']
            similarity: number
        }>).map((row) => ({
            content: row.content,
            similarity: row.similarity,
            metadata: row.metadata ?? { fudo_product_id: row.fudo_product_id },
        }))
    } catch (err) {
        console.error('[RAG] searchProducts error:', err)
        return []
    }
}
