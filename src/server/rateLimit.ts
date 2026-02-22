/**
 * Rate Limiter middleware — Supabase RPC increment_rate_limit
 *
 * Skill: project-development — pipeline discreto, idempotente
 * Límites:
 *   /api/chat → 20 req/min por IP (RAG es costoso)
 *   /api/checkout → 5 req/min por IP (evitar fraude)
 *
 * Retorna NextResponse con 429 si se excede el límite.
 * Uso: const limited = await checkRateLimit(req, '/api/chat', 20)
 *      if (limited) return limited
 */

import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/services/supabase.service'

const DEFAULT_LIMITS: Record<string, number> = {
    '/api/chat': 20,
    '/api/chat/route': 20,
    '/api/webhooks/wompi': 50,
    default: 30,
}

function getIdentifier(req: NextRequest): string {
    return (
        req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
        req.headers.get('x-real-ip') ??
        '127.0.0.1'
    )
}

export async function checkRateLimit(
    req: NextRequest,
    endpoint: string,
    customLimit?: number
): Promise<NextResponse | null> {
    try {
        const identifier = getIdentifier(req)
        const limit = customLimit ?? DEFAULT_LIMITS[endpoint] ?? DEFAULT_LIMITS.default

        const { data, error } = await supabaseAdmin.rpc('increment_rate_limit', {
            p_identifier: identifier,
            p_endpoint: endpoint,
        })

        if (error) {
            // Si RPC falla, permitir la request (fail open para no romper el servicio)
            console.warn('[RateLimit] RPC error — fail open:', error.message)
            return null
        }

        const count = data as number
        if (count > limit) {
            return NextResponse.json(
                {
                    error: 'Demasiadas solicitudes. Por favor espera un momento.',
                    retry_after: 60,
                },
                {
                    status: 429,
                    headers: {
                        'Retry-After': '60',
                        'X-RateLimit-Limit': limit.toString(),
                        'X-RateLimit-Remaining': '0',
                    },
                }
            )
        }

        return null // Permitir la request
    } catch {
        return null // Fail open
    }
}
