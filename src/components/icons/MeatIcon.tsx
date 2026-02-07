export default function MeatIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 2v6M12 2v6M16 2v6" strokeLinecap="round" />
            <path d="M6 8h12c1.1 0 2 .9 2 2v8c0 2.2-1.8 4-4 4H8c-2.2 0-4-1.8-4-4v-8c0-1.1.9-2 2-2z" />
            <path d="M8 14h8M8 17h6" strokeLinecap="round" />
        </svg>
    );
}
