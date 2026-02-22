/**
 * FUDO Worker — BullMQ
 *
 * Procesa jobs 'michelangelo-orders':
 * - send-to-fudo: Envía pedido a FUDO API con retry exponencial
 * - notify-whatsapp: Notifica al cliente (YCloud stub — Fase 4)
 */

import { Worker, type Job } from 'bullmq'
import { redisConnection } from '../redis'
import { fudoService } from '@/services/fudo.service'
import { supabaseAdmin } from '@/services/supabase.service'
import type { SendToFudoJobData, NotifyWhatsAppJobData, OrderJobName, OrderJobData } from '../queues/order.queue'

async function processSendToFudo(job: Job<SendToFudoJobData>) {
    const { orderId, items, customer } = job.data

    console.info(`[Worker] send-to-fudo orderId=${orderId} attempt=${job.attemptsMade + 1}`)

    await supabaseAdmin
        .from('orders')
        .update({ status: 'pending_fudo', retry_count: job.attemptsMade })
        .eq('id', orderId)

    const fudoOrder = await fudoService.createOrder({
        items: items.map((i) => ({
            product_id: i.fudo_product_id,
            quantity: i.quantity,
            unit_price: i.price,
        })),
        customer_name: customer.name,
        customer_phone: customer.phone,
        delivery_address: customer.address,
        notes: customer.notes,
    })

    await supabaseAdmin
        .from('orders')
        .update({ status: 'sent_to_fudo', fudo_order_id: fudoOrder.id })
        .eq('id', orderId)

    console.info(`[Worker] ✅ FUDO order=${fudoOrder.id} for orderId=${orderId}`)
}

async function processNotifyWhatsApp(job: Job<NotifyWhatsAppJobData>) {
    const { orderId, customerPhone } = job.data
    console.info(`[Worker] notify-whatsapp orderId=${orderId} phone=${customerPhone}`)
    // TODO Fase 4: YCloud API integration
    console.info(`[Worker] ✅ WhatsApp stub notified for orderId=${orderId}`)
}

export function startFudoWorker() {
    const worker = new Worker<OrderJobData, void, OrderJobName>(
        'michelangelo-orders',
        async (job) => {
            if (job.name === 'send-to-fudo') {
                await processSendToFudo(job as Job<SendToFudoJobData>)
            } else if (job.name === 'notify-whatsapp') {
                await processNotifyWhatsApp(job as Job<NotifyWhatsAppJobData>)
            }
        },
        { connection: redisConnection, concurrency: 5 }
    )

    worker.on('completed', (job) =>
        console.info(`[Worker] ${job.id} (${job.name}) completed ✅`)
    )

    worker.on('failed', (job, err) => {
        console.error(`[Worker] ${job?.id} (${job?.name}) failed: ${err.message}`)
        if (job?.name === 'send-to-fudo') {
            const { orderId } = job.data as SendToFudoJobData
            supabaseAdmin.from('orders')
                .update({ status: 'failed', last_error: err.message })
                .eq('id', orderId)
                .then(() => console.info(`[Worker] Order ${orderId} marked failed`))
        }
    })

    console.info('[Worker] FUDO worker started 🚀')
    return worker
}
