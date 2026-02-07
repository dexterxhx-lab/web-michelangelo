export default function VegetarianIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 22V8M12 8c-3 0-5-2-5-5h10c0 3-2 5-5 5z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 12c-1 1-2 3-2 5 0 2.2 1.8 4 4 4M16 12c1 1 2 3 2 5 0 2.2-1.8 4-4 4" strokeLinecap="round" />
        </svg>
    );
}
