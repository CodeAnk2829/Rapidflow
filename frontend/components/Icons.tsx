const palette = [
    "bg-brand-700",
    "bg-sky-700",
    "bg-emerald-700",
    "bg-rose-700",
    "bg-slate-600",
];

export function AppChip({ name, size = "sm" }: { name: string, size?: "sm" | "md" }) {
    const color = palette[(name.charCodeAt(0) || 0) % palette.length];
    const dims = size === "md" ? "size-10 text-base rounded-xl" : "size-7 text-xs rounded-lg";
    return <span
        title={name}
        className={`grid shrink-0 place-items-center font-semibold text-white ring-2 ring-surface ${color} ${dims}`}
    >
        {name.charAt(0).toUpperCase()}
    </span>
}

export default function Icons({ trigger, actions }: {
    trigger: string,
    actions: string[]
}) {
    return <div className="flex items-center -space-x-1.5">
        <AppChip name={trigger} />
        {actions.map((action, key) => <AppChip key={key} name={action} />)}
    </div>
}
