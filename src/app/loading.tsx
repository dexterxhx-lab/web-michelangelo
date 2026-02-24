export default function Loading() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-carbon">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full border-4 border-gold/20
                        border-t-fire-orange animate-spin" />
                <p className="text-gold text-sm font-semibold tracking-widest uppercase">
                    Calentando el horno...
                </p>
            </div>
        </div>
    );
}
