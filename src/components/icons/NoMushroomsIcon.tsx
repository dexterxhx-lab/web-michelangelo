export default function NoMushroomsIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 11c-4 0-7-2-7-5 0-2 3-4 7-4s7 2 7 4c0 3-3 5-7 5z" />
            <path d="M10 11v9h4v-9" strokeLinejoin="round" />
            <line x1="4" y1="4" x2="20" y2="20" strokeLinecap="round" stroke="#ff0000" strokeWidth="2" />
        </svg>
    );
}
