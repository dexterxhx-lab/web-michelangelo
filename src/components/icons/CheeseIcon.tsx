export default function CheeseIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 18L12 4l8 14H4z" strokeLinejoin="round" />
            <circle cx="9" cy="12" r="1.5" fill="currentColor" />
            <circle cx="14" cy="14" r="1.5" fill="currentColor" />
            <circle cx="11" cy="16" r="1" fill="currentColor" />
        </svg>
    );
}
