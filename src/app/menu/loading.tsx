export default function MenuLoading() {
    return (
        <div className="min-h-screen bg-bg-main pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header skeleton */}
                <div className="text-center mb-12">
                    <div className="h-10 w-64 bg-bg-elevated rounded-xl mx-auto mb-3 animate-shimmer
                          bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                    <div className="h-5 w-96 bg-bg-elevated rounded-lg mx-auto animate-shimmer
                          bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                </div>
                {/* Grid skeleton — 9 cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="bg-bg-card border border-border rounded-2xl overflow-hidden">
                            <div className="h-52 bg-bg-elevated animate-shimmer
                              bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                            <div className="p-5 space-y-3">
                                <div className="h-6 w-3/4 bg-bg-elevated rounded-lg animate-shimmer
                                bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                                <div className="h-5 w-1/3 bg-bg-elevated rounded-lg animate-shimmer
                                bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                                <div className="h-11 w-full bg-bg-elevated rounded-xl animate-shimmer
                                bg-gradient-to-r from-bg-elevated via-bg-card to-bg-elevated bg-[length:200%_100%]" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
