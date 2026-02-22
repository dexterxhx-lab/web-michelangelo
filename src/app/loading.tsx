export default function GlobalLoading() {
    return (
        <div className="min-h-screen bg-bg-main flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                <p className="font-body text-text-muted text-sm tracking-widest uppercase animate-pulse">
                    Cargando...
                </p>
            </div>
        </div>
    )
}
