/**
 * Wompi Service — Pasarela de pagos Colombia
 *
 * Docs: https://docs.wompi.co/
 * Fase 3: Crear transacciones + verificar webhooks
 *
 * Skill: project-development — pipeline discreto, validación antes de procesar
 */

const WOMPI_BASE = 'https://production.wompi.co/v1'
const WOMPI_SANDBOX_BASE = 'https://sandbox.wompi.co/v1'

function getBase() {
    return process.env.WOMPI_ENV === 'production' ? WOMPI_BASE : WOMPI_SANDBOX_BASE
}

export interface WompiTransaction {
    id: string
    status: 'PENDING' | 'APPROVED' | 'DECLINED' | 'VOIDED' | 'ERROR'
    reference: string
    amount_in_cents: number
    currency: string
    payment_method_type: string
    redirect_url?: string
    payment_link?: { permalink: string }
}

export interface WompiPaymentLinkRequest {
    name: string
    description: string
    single_use: boolean
    collect_shipping: boolean
    amount_in_cents: number
    currency: string
    redirect_url: string
    customer_data: {
        customer_first_name: string
        customer_last_name: string
        customer_phone_number: string
        customer_email?: string
    }
}

/**
 * Crear un Payment Link reutilizable para la orden
 * El cliente paga en la página de Wompi y regresa al redirect_url
 */
export async function createWompiPaymentLink(
    request: WompiPaymentLinkRequest
): Promise<WompiTransaction> {
    const res = await fetch(`${getBase()}/payment_links`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.WOMPI_PRIVATE_KEY}`,
        },
        body: JSON.stringify(request),
        cache: 'no-store',
    })

    if (!res.ok) {
        const text = await res.text()
        throw new Error(`[Wompi] Payment link error: ${res.status} — ${text}`)
    }

    const { data } = await res.json()
    return data
}

/**
 * Verificar firma de webhook Wompi
 * HMAC-SHA256 de: timestamp + id + status + amountInCents + currency + checkSum
 */
export async function verifyWompiWebhook(
    payload: Record<string, unknown>,
    signature: string
): Promise<boolean> {
    const event = payload as {
        timestamp?: number
        data?: { transaction?: { id: string; status: string; amount_in_cents: number; currency: string } }
    }

    const transaction = event.data?.transaction
    if (!transaction) return false

    const checkSum = process.env.WOMPI_EVENTS_KEY ?? ''
    const str = `${event.timestamp}${transaction.id}${transaction.status}${transaction.amount_in_cents}${transaction.currency}${checkSum}`

    // Web Crypto API — Edge-compatible
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(process.env.WOMPI_PRIVATE_KEY ?? ''),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    )
    const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(str))
    const computedSignature = Array.from(new Uint8Array(signatureBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')

    return computedSignature === signature
}
