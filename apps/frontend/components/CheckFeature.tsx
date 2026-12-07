export const CheckFeature = ({ label }: {
    label: string
}) => {
    return <div className="flex items-center gap-3 text-slate-300">
        <CheckMark />
        {label}
    </div>
}

function CheckMark() {
    return <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-500/15 ring-1 ring-brand-400/30">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="size-3.5 text-brand-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
    </span>
}
