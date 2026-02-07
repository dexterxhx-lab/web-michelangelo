export default function NoOnionIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="14" r="6" />
            <path d="M12 8V4M10 4h4" strokeLinecap="round" />
            <line x1="4" y1="4" x2="20" y2="20" strokeLinecap="round" stroke="#ff0000" strokeWidth="2" />
        </svg>
    );
}
