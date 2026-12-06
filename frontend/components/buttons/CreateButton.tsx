export default function CreateButton({ onClick }: {
    onClick: () => void
}) {
    return <button
        onClick={onClick}
        className="group inline-flex items-center gap-2 rounded-full bg-brand-500 py-2.5 pl-4 pr-5 text-sm font-semibold text-[#1a0f05] shadow-lift transition-all hover:bg-brand-400 active:scale-[0.98]"
    >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-4 transition-transform group-hover:rotate-90">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
        </svg>
        Create Zap
    </button>
}
