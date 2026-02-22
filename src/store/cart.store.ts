import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    fudo_product_id?: string
    name: string
    price: number
    quantity: number
    image?: string
    size?: string
    category?: string
}

interface CartStore {
    items: CartItem[]
    sessionId: string | null
    isOpen: boolean

    // Actions
    addItem: (item: Omit<CartItem, 'quantity'>) => void
    removeItem: (id: string) => void
    updateQuantity: (id: string, quantity: number) => void
    clearCart: () => void
    setSessionId: (id: string) => void
    openCart: () => void
    closeCart: () => void
    toggleCart: () => void

    // Selectors (as functions for compatibility)
    getTotal: () => number
    getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            sessionId: null,
            isOpen: false,

            addItem: (item) =>
                set((state) => {
                    const key = `${item.id}-${item.size ?? 'default'}`
                    const existing = state.items.find(
                        (i) => `${i.id}-${i.size ?? 'default'}` === key
                    )
                    if (existing) {
                        return {
                            items: state.items.map((i) =>
                                `${i.id}-${i.size ?? 'default'}` === key
                                    ? { ...i, quantity: i.quantity + 1 }
                                    : i
                            ),
                        }
                    }
                    return { items: [...state.items, { ...item, quantity: 1 }] }
                }),

            removeItem: (id) =>
                set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

            updateQuantity: (id, quantity) =>
                set((state) => ({
                    items:
                        quantity <= 0
                            ? state.items.filter((i) => i.id !== id)
                            : state.items.map((i) =>
                                i.id === id ? { ...i, quantity } : i
                            ),
                })),

            clearCart: () => set({ items: [], sessionId: null }),
            setSessionId: (id) => set({ sessionId: id }),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

            getTotal: () =>
                get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

            getItemCount: () =>
                get().items.reduce((sum, i) => sum + i.quantity, 0),
        }),
        {
            name: 'michelangelo-cart',
            version: 1,
            // Only persist data, not UI state
            partialize: (state) => ({
                items: state.items,
                sessionId: state.sessionId,
            }),
        }
    )
)
