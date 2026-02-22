'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen bg-bg-main flex flex-col items-center justify-center gap-6 p-6">
      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
        <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
      </div>
      <div className="text-center">
        <h2 className="font-display text-2xl text-text-primary mb-2">Algo salió mal</h2>
        <p className="text-text-muted text-sm max-w-sm">
          {error?.message || 'Ocurrió un error inesperado. Por favor intenta de nuevo.'}
        </p>
      </div>
      <button
        onClick={reset}
        className="px-8 py-3 bg-primary text-bg-main font-body font-semibold rounded-xl
                   hover:bg-primary-light transition-colors duration-200 cursor-pointer">
        Reintentar
      </button>
    </div>
  )
}
