import { ReactNode } from "react";

export default function CustomNode({ children, title, index, onClick, selected = false }: {
    children: ReactNode,
    title: string,
    index: number
    onClick: () => void
    selected?: boolean
}) {
    const isTrigger = index === 1;

    return <button
        type="button"
        onClick={onClick}
        className={`group w-[460px] cursor-pointer rounded-2xl border p-4 text-start shadow-card backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:shadow-lift ${selected ? "border-brand-400/40 bg-surface-raised" : "border-white/10 bg-surface-raised/90"}`}
    >
        <div className="flex items-center gap-4">
            <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${selected ? "bg-brand-500 text-[#1a0f05]" : "bg-brand-500/10 text-brand-300 ring-1 ring-inset ring-brand-400/30"}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="size-5">
                    <path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.7L13.5 2Z" />
                </svg>
            </span>
            <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {index}. {isTrigger ? "Trigger" : "Action"}
                </div>
                <div className="truncate text-base font-semibold text-white">{title}</div>
                <div className="truncate text-sm text-slate-400">{children}</div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
        </div>
    </button>
}
