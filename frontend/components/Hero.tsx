"use client";

import { useRouter } from "next/navigation";
import { PrimaryButton } from "./buttons/PrimaryButton";
import { AppChip } from "./Icons";

export default function Hero() {
    const router = useRouter();

    return <section className="relative overflow-hidden">

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-32">
            <div className="animate-fade-up">
                <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    Automate <span className="text-brand-400">without limits</span>
                </h1>
                <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400">
                    Start a Zap from a webhook and chain actions like email and Slack on a visual canvas. No glue code, no server to run, and no waiting on anyone else.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <PrimaryButton size="lg" onClick={() => router.push("/signup")}>
                        Start free with email
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                    </PrimaryButton>
                    <PrimaryButton size="lg" variant="outline" onClick={() => router.push("/login")}>
                        Log in
                    </PrimaryButton>
                </div>
                <p className="mt-5 text-sm text-slate-400">Free forever for core features · No credit card required</p>
            </div>

            <FlowIllustration />
        </div>
    </section>
}

function FlowIllustration() {
    return <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-card">
        <div className="border-b border-white/10 px-5 py-3 font-mono text-xs text-slate-400">
            POST /hooks/catch/&lt;user&gt;/&lt;zap&gt;
        </div>
        <pre className="overflow-x-auto px-5 py-4 font-mono text-sm leading-relaxed text-slate-200">{`{
  "event": "order.created",
  "total": 49
}`}</pre>
        <ul className="divide-y divide-white/5 border-t border-white/10">
            <ActionRow app="Gmail" title="Send an email" detail="Order confirmation" />
            <ActionRow app="Slack" title="Post to channel" detail="#orders" />
        </ul>
    </div>
}

function ActionRow({ app, title, detail }: { app: string, title: string, detail: string }) {
    return <li className="flex items-center gap-4 px-5 py-4">
        <AppChip name={app} size="md" />
        <div className="min-w-0 flex-1">
            <div className="truncate font-medium text-white">{title}</div>
            <div className="truncate text-sm text-slate-400">{detail}</div>
        </div>
    </li>
}
