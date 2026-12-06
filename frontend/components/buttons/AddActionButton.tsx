export default function AddActionButton({ onClick }: {
    onClick?: () => void
}) {
    return <button
        onClick={onClick}
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-raised/90 py-2 pl-3 pr-4 text-sm font-medium text-slate-200 shadow-card backdrop-blur transition-all hover:border-brand-400/50 hover:text-white active:scale-[0.98]"
    >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-4 text-brand-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
        </svg>
        Add action
    </button>
}
