import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Administración | Michelangelo's",
    description: 'Panel de administración — acceso restringido.',
}

// Placeholder para Fase 5 — RLS + Admin roles
export default function AdminPage() {
    return (
        <main className="min-h-screen bg-bg-main pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h1 className="font-display text-3xl text-text-primary mb-3">Panel de Administración</h1>
                    <div className="w-12 h-px bg-primary mx-auto" />
                </div>
                <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
                    <p className="font-body text-text-muted">
                        Panel Admin (Supabase RLS + Roles) — Fase 5
                    </p>
                </div>
            </div>
        </main>
    )
}
