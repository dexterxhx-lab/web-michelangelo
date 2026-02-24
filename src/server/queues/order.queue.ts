/**
 * Order Queue — BullMQ
 *
 * Fase 3: Cola resiliente para envío de pedidos a FUDO.
 * 3 intentos con backoff exponencial: 2s → 4s → 8s
 *
 * Antigravity: project-development skill — pipeline idempotente
 */

import { Queue } from 'bullmq'
import { redisConnection } from '@/server/redis'

export interface SendToFudoJobData {
    orderId: string
    items: Array<{
        fudo_product_id: string
        name: string
        price: number
        quantity: number
        size?: string
    }>
    customer: {
        name: string
        phone: string
        email?: string
        address?: string
        notes?: string
    }
    total: number
}

export interface NotifyWhatsAppJobData {
    orderId: string
    fudoOrderId?: string
    customerPhone: string
    customerName: string
    total: number
    items: Array<{ name: string; quantity: number; price: number }>
}

export type OrderJobName = 'send-to-fudo' | 'notify-whatsapp'
export type OrderJobData = SendToFudoJobData | NotifyWhatsAppJobData

let queueInstance: Queue<OrderJobData, void, OrderJobName> | null = null

export function getOrderQueue() {
    if (!queueInstance) {
        queueInstance = new Queue<OrderJobData, void, OrderJobName>(
            'michelangelo-orders',
            {
                connection: redisConnection,
                defaultJobOptions: {
                    attempts: 3,
                    backoff: {
                        type: 'exponential',
                        delay: 2_000,
                    },
                    removeOnComplete: { count: 100 },
                    removeOnFail: { count: 200 },
                },
            }
        )
    }
    return queueInstance
}
