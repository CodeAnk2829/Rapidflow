export function Input({ type, name, id, placeholder, label, autoComplete }: {
    type: string,
    name: string,
    id: string,
    placeholder: string,
    label: string,
    autoComplete?: string
}) {
    return <div className="flex flex-col gap-1.5 text-left">
        <label htmlFor={id} className="text-sm font-medium text-slate-300">{label}</label>
        <input
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors hover:border-white/20 focus:border-brand-400 focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-brand-500/15"
            type={type}
            name={name}
            id={id}
            placeholder={placeholder}
            autoComplete={autoComplete}
            required
        />
    </div>
}
