export default function NewBadgeIcon({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#00F0FF" stroke="currentColor" strokeWidth="1.5" />
            <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#000">NEW</text>
        </svg>
    );
}
