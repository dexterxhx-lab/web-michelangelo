'use client'

/**
 * MenuHorizontalSSR — Wrapper cliente para el filtro de categorías
 *
 * Este es el CLIENT BOUNDARY en la arquitectura RSC del menú:
 * - menu/page.tsx es RSC (server) → pasa la data
 * - MenuHorizontalSSR es client (estado del filtro activo)
 * - MenuGrid es RSC (fetch servidor)
 *
 * Skill: RSC First — mínimo JS en cliente (solo estado del filtro)
 * Skill: Fluidez 60fps — spring animations, willChange, GPU
 */

import { useRouter, useSearchParams } from 'next/navigation'
import { Pizza, Utensils, UtensilsCrossed, Flame, Sun, Salad, CupSoda } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { isAlmuerzoTime } from '@/lib/timeUtils'

interface Category {
    name: string
    slug: string
    icon: LucideIcon
    timeRestricted?: boolean
}

const CATEGORIES: Category[] = [
    { name: 'Pizzas', slug: 'pizzas', icon: Pizza },
    { name: 'Lasañas', slug: 'lasagna', icon: Utensils },
    { name: 'Pastas', slug: 'pastas', icon: UtensilsCrossed },
    { name: 'Parrilla', slug: 'asados', icon: Flame },
    { name: 'Almuerzos', slug: 'menu-ejecutivo', icon: Sun, timeRestricted: true },
    { name: 'Entradas', slug: 'entradas', icon: Salad },
    { name: 'Bebidas', slug: 'bebidas', icon: CupSoda },
]

export function MenuHorizontalSSR() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const selectedSlug = searchParams.get('category') ?? CATEGORIES[0].slug
    const isValidTime = isAlmuerzoTime()

    const handleSelect = (slug: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('category', slug)
        router.push(`/menu?${params.toString()}`, { scroll: false })
    }

    return (
        <nav
            aria-label="Categorías del menú"
            className="w-full bg-bg-dark/90 backdrop-blur-md border-b border-border sticky top-16 md:top-0 z-30"
        >
            <ul className="flex items-center gap-2 overflow-x-auto py-3 px-4 no-scrollbar scrollbar-hide">
                {CATEGORIES.map(({ name, slug, icon: Icon, timeRestricted }) => {
                    const isLocked = timeRestricted && !isValidTime
                    const isSelected = selectedSlug === slug

                    return (
                        <li key={slug} className="flex-shrink-0">
                            <button
                                disabled={!!isLocked}
                                aria-disabled={!!isLocked}
                                aria-pressed={isSelected}
                                onClick={() => !isLocked && handleSelect(slug)}
                                className={[
                                    'flex items-center gap-2 px-5 py-2.5 rounded-full font-body font-medium transition-all duration-300 cursor-pointer',
                                    isSelected
                                        ? 'bg-primary text-bg-main shadow-gold-glow'
                                        : 'bg-bg-card text-text-muted hover:text-text-primary hover:bg-bg-elevated border border-border',
                                    isLocked ? 'opacity-40 cursor-not-allowed' : '',
                                ].join(' ')}
                            >
                                <Icon size={16} aria-hidden="true" className={isSelected ? 'text-bg-main' : 'text-primary/70'} />
                                <span className="text-sm">
                                    {name}
                                    {isLocked && <span className="text-[10px] ml-1 opacity-75">(11am-3pm)</span>}
                                </span>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default MenuHorizontalSSR
