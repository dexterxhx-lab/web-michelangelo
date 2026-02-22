import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'customer' | 'admin' | 'staff'

export interface AuthUser {
    id: string
    email: string
    name?: string
    role: UserRole
    avatarUrl?: string
}

interface AuthStore {
    user: AuthUser | null
    isAuthenticated: boolean
    isLoading: boolean

    setUser: (user: AuthUser | null) => void
    setLoading: (loading: boolean) => void
    logout: () => void
    isAdmin: () => boolean
}

export const useAuthStore = create<AuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            isLoading: false,

            setUser: (user) =>
                set({ user, isAuthenticated: !!user, isLoading: false }),

            setLoading: (isLoading) => set({ isLoading }),

            logout: () => set({ user: null, isAuthenticated: false }),

            isAdmin: () => get().user?.role === 'admin',
        }),
        {
            name: 'michelangelo-auth',
            version: 1,
            partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
        }
    )
)
