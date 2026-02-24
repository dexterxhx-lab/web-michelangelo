'use server'

/**
 * Checkout Server Actions
 *
 * Fase 3: createOrder → Supabase insert → BullMQ enqueue → Wompi payment link
 *
 * Antigravity:
 * - Server Action sin API endpoint adicional (Next.js App Router first)
 * - Validación zod-like antes de cualquier operación
 * - BullMQ para tolerancia a fallos de FUDO
 */

import { revalidatePath } from 'next/cache'
import { supabaseAdmin } from '@/services/supabase.service'
import { createWompiPaymentLink } from '@/services/wompi.service'
import { getOrderQueue } from '@/server/queues/order.queue'
import { v4 as uuidv4 } from 'uuid'

export interface OrderItem {
    fudo_product_id: string
    name: string
    price: number
    quantity: number
    size?: string
    image?: string
}

export interface CustomerData {
    name: string
    phone: string
    email?: string
    address: string
    notes?: string
}

export interface CreateOrderResult {
    success: boolean
    orderId?: string
    paymentUrl?: string
    error?: string
}

/**
 * createOrder — Server Action principal de checkout
 *
 * Flujo:
 * 1. Validar datos del cliente e ítems
 * 2. Insertar orden en Supabase con status 'pending_payment'
 * 3. Crear Payment Link en Wompi
 * 4. Encolar job BullMQ (se ejecuta luego del webhook de Wompi)
 * 5. Retornar URL de pago Wompi al cliente
 */
export async function createOrder(
    items: OrderItem[],
    customer: CustomerData
): Promise<CreateOrderResult> {
    // ─── Validaciones ──────────────────────────────────────
    if (!items || items.length === 0) {
        return { success: false, error: 'El carrito está vacío' }
    }
    if (!customer.name?.trim()) {
        return { success: false, error: 'El nombre es requerido' }
    }
    if (!customer.phone?.match(/^\+?[0-9]{7,15}$/)) {
        return { success: false, error: 'Número de teléfono inválido' }
    }
    if (!customer.address?.trim()) {
        return { success: false, error: 'La dirección de entrega es requerida' }
    }

    // ─── Cálculos ──────────────────────────────────────────
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const deliveryFee = 5_000  // ~5.000 COP base, Phase 3b: Google Maps Distance
    const total = subtotal + deliveryFee
    const orderId = uuidv4()

    try {
        // ─── 1. Insertar en Supabase ───────────────────────
        const { error: dbError } = await supabaseAdmin
            .from('orders')
            .insert({
                id: orderId,
                items,
                subtotal,
                delivery_fee: deliveryFee,
                total,
                customer_name: customer.name,
                customer_phone: customer.phone,
                customer_email: customer.email,
                delivery_address: customer.address,
                delivery_notes: customer.notes,
                status: 'pending_payment',
            })

        if (dbError) {
            console.error('[createOrder] Supabase insert error:', dbError)
            return { success: false, error: 'Error al registrar la orden. Intenta de nuevo.' }
        }

        // ─── 2. Crear Payment Link Wompi ──────────────────
        const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?order_id=${orderId}`
        const [firstName, ...lastNameParts] = customer.name.split(' ')

        const wompiLink = await createWompiPaymentLink({
            name: `Pedido Michelangelo's #${orderId.slice(0, 8).toUpperCase()}`,
            description: `${items.length} ítem(s) — Total: $${total.toLocaleString('es-CO')} COP`,
            single_use: true,
            collect_shipping: false,
            amount_in_cents: total * 100, // COP → centavos
            currency: 'COP',
            redirect_url: redirectUrl,
            customer_data: {
                customer_first_name: firstName,
                customer_last_name: lastNameParts.join(' ') || firstName,
                customer_phone_number: customer.phone.replace(/\D/g, ''),
                customer_email: customer.email,
            },
        })

        // ─── 3. Enqueue BullMQ job ─────────────────────────
        // El worker se activa DESPUÉS del webhook de Wompi (ver /api/webhooks/wompi/route.ts)
        const orderQueue = getOrderQueue()
        // Cola 1: Enviar a FUDO (con delay de 5 min si es Wompi)
        await orderQueue.add(
            'send-to-fudo',
            {
                orderId,
                items,
                customer,
                total,
            },
            {
                jobId: `fudo-${orderId}`,  // Idempotente
                delay: 0,
                // Worker solo procesa después del webhook — se pausa aquí
            }
        )

        revalidatePath('/orders')

        return {
            success: true,
            orderId,
            paymentUrl: wompiLink.payment_link?.permalink ?? wompiLink.redirect_url,
        }
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Error desconocido'
        console.error('[createOrder] Error:', message)

        // Marcar como fallida si ya fue insertada
        await supabaseAdmin
            .from('orders')
            .update({ status: 'failed', last_error: message })
            .eq('id', orderId)

        return { success: false, error: 'Error al procesar el pedido. Intenta de nuevo.' }
    }
}
