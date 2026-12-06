import { useRouter } from "next/navigation"
import Icons from "./Icons"
import { Zap } from "@/types/zap"

export default function ZapTable({ zaps }: {
    zaps: Zap[]
}) {
    const router = useRouter();

    return <div className="overflow-x-auto rounded-2xl border border-white/10 bg-surface/80 shadow-card">
        <table className="w-full min-w-[420px] table-auto text-sm">
            <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4 text-start font-medium">Name</th>
                    <th className="px-6 py-4 text-start font-medium">Apps</th>
                </tr>
            </thead>
            <tbody>
                {zaps.map((zap) => {
                    return <tr
                        key={zap.id}
                        onClick={() => router.push(`/zap/${zap.id}`)}
                        className="group cursor-pointer border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]"
                    >
                        <td className="px-6 py-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-500/10 text-brand-300 ring-1 ring-brand-400/20">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="size-4">
                                        <path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.7L13.5 2Z" />
                                    </svg>
                                </span>
                                <span title={zap.name} className="max-w-[28ch] truncate font-medium text-white transition-colors group-hover:text-brand-300 sm:max-w-[40ch]">{zap.name}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <Icons
                                trigger={zap.trigger?.type?.name ?? "Trigger"}
                                actions={(zap.actions ?? []).map((a) => a.type?.name ?? "Action")}
                            />
                        </td>
                    </tr>
                })}
            </tbody>
        </table>
    </div>
}
