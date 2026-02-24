/**
 * Wompi Webhook Handler
 * POST /api/webhooks/wompi
 *
 * Recibe notificaciones de pago de Wompi y activa el worker de FUDO.
 *
 * Antigravity:
 * - Verificación HMAC-SHA256 antes de procesar
 * - Idempotencia: el job BullMQ tiene jobId fijo → no duplica si recibe 2 veces
 * - Edge Runtime para latencia mínima
 */

import { type NextRequest, NextResponse } from 'next/server'
import { verifyWompiWebhook } from '@/services/wompi.service'
import { supabaseAdmin } from '@/services/supabase.service'
import { getOrderQueue } from '@/server/queues/order.queue'

export const runtime = 'nodejs'  // BullMQ needs node runtime (ioredis)
export const dynamic = 'force-dynamic'

interface WompiEventPayload {
    event: string
    data: {
        transaction: {
            id: string
            status: 'PENDING' | 'APPROVED' | 'DECLINED' | 'VOIDED' | 'ERROR'
            reference: string
            amount_in_cents: number
            currency: string
        }
    }
    timestamp: number
    signature: { checksum: string; properties: string[] }
}

export async function POST(req: NextRequest) {
    try {
        const payload = await req.json() as WompiEventPayload
        const signature = payload?.signature?.checksum

        if (!signature) {
            return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
        }

        // ─── Verificar firma HMAC ──────────────────────────
        const isValid = await verifyWompiWebhook(
            payload as unknown as Record<string, unknown>,
            signature
        )

        if (!isValid) {
            console.warn('[Wompi Webhook] Invalid signature — ignoring')
            return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
        }

        const { transaction } = payload.data
        const orderId = transaction.reference  // reference = nuestro orderId

        console.info(`[Wompi Webhook] event=${payload.event} status=${transaction.status} orderId=${orderId}`)

        // ─── Procesar según status ─────────────────────────
        if (transaction.status === 'APPROVED') {
            // Actualizar estado en Supabase
            await supabaseAdmin
                .from('orders')
                .update({
                    status: 'payment_confirmed',
                    wompi_transaction_id: transaction.id,
                })
                .eq('id', orderId)

            // Activar el job de FUDO que estaba en espera
            // Si el job ya existe con este ID, BullMQ lo ignora (idempotente)
            try {
                const orderQueue = getOrderQueue()
                const job = await orderQueue.getJob(`fudo-${orderId}`)
                if (job) {
                    await job.changeDelay(0)  // Activar inmediatamente
                }
            } catch {
                // Job ya fue procesado o no existe, no es error crítico
                console.info(`[Wompi Webhook] Job fudo-${orderId} already processed or not found`)
            }

            return NextResponse.json({ received: true, status: 'payment_confirmed' })
        }

        if (['DECLINED', 'VOIDED', 'ERROR'].includes(transaction.status)) {
            await supabaseAdmin
                .from('orders')
                .update({
                    status: 'cancelled',
                    wompi_transaction_id: transaction.id,
                    last_error: `Wompi: ${transaction.status}`,
                })
                .eq('id', orderId)

            return NextResponse.json({ received: true, status: 'cancelled' })
        }

        // PENDING — no acción
        return NextResponse.json({ received: true, status: 'pending' })
    } catch (err) {
        console.error('[Wompi Webhook] Error:', err)
        return NextResponse.json({ error: 'Internal error' }, { status: 500 })
    }
}
