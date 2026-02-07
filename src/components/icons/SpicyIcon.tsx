export default function SpicyIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 2c0 2-1 3-2 4-1 1-2 2-2 4 0 3 2 5 5 6v6h2v-6c3-1 5-3 5-6 0-2-1-3-2-4-1-1-2-2-2-4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 2c1 0 2 1 3 2" strokeLinecap="round" />
        </svg>
    );
}
