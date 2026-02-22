/**
 * MenuGridSkeleton — Shimmer loading placeholder
 * Matches the exact dimensions of MenuGrid to guarantee CLS = 0.
 * Skill: ui-ux-pro-max — no white screens, Antigravity standard.
 */
export function MenuGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
                <div
                    key={i}
                    className="bg-bg-card border border-border rounded-2xl overflow-hidden"
                >
                    {/* Image skeleton */}
                    <div
                        className="h-52 bg-bg-elevated animate-shimmer"
                        style={{
                            background: 'linear-gradient(90deg, #1C1C1C 25%, #252525 50%, #1C1C1C 75%)',
                            backgroundSize: '200% 100%',
                            animation: 'shimmer 2s linear infinite',
                        }}
                    />
                    {/* Content skeleton */}
                    <div className="p-5 space-y-3">
                        {/* Title */}
                        <div
                            className="h-6 w-3/4 rounded-lg"
                            style={{
                                background: 'linear-gradient(90deg, #1C1C1C 25%, #252525 50%, #1C1C1C 75%)',
                                backgroundSize: '200% 100%',
                                animation: `shimmer 2s linear ${i * 0.1}s infinite`,
                            }}
                        />
                        {/* Price */}
                        <div
                            className="h-5 w-1/3 rounded-lg"
                            style={{
                                background: 'linear-gradient(90deg, #1C1C1C 25%, #252525 50%, #1C1C1C 75%)',
                                backgroundSize: '200% 100%',
                                animation: `shimmer 2s linear ${i * 0.1 + 0.1}s infinite`,
                            }}
                        />
                        {/* Button */}
                        <div
                            className="h-11 w-full rounded-xl"
                            style={{
                                background: 'linear-gradient(90deg, #1C1C1C 25%, #252525 50%, #1C1C1C 75%)',
                                backgroundSize: '200% 100%',
                                animation: `shimmer 2s linear ${i * 0.1 + 0.2}s infinite`,
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}
