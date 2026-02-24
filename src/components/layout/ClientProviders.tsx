'use client'

/**
 * ClientProviders — Monta los componentes pesados del cliente (ChatBot, CartDrawer)
 *
 * En Next.js App Router, `layout.tsx` es un Server Component por defecto.
 * No se puede usar `next/dynamic` con `{ ssr: false }` directamente allí.
 * Este componente actúa como boundary ("use client") para montar lazy-loaded UI.
 */

import dynamic from 'next/dynamic'

const ChatBot = dynamic(() => import('@/components/chat/ChatBot'), {
    ssr: false,
})

const CartDrawer = dynamic(
    () => import('@/components/cart/CartDrawer').then((m) => m.CartDrawer),
    { ssr: false }
)

export function ClientProviders() {
    return (
        <>
            <CartDrawer />
            <ChatBot />
        </>
    )
}
