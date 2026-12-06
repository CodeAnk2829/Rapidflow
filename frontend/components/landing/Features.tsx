import { AppChip } from "../Icons";

const features = [
    ["Multi-step Zaps", "One trigger can fan out into as many actions as you like. Add a step with one click on the canvas."],
    ["Point and click, or just POST", "Build on the canvas without code. Every Zap also gets a webhook URL, so any system that can send an HTTP POST can start it."],
    ["Runs on its own", "Zaps run in the background the moment a trigger fires, around the clock."],
    ["Everything in one list", "See each Zap and the apps it connects, all from your dashboard."],
];

export default function Features() {
    return <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="self-start lg:sticky lg:top-28">
                <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">Built for work that repeats</h2>
                <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                    {["Webhooks", "Email", "Slack"].map((a, i, arr) => <div key={a} className="flex items-center gap-3">
                        <AppChip name={a} size="md" />
                        {i < arr.length - 1 && <span className="h-px w-8 bg-brand-400/40" />}
                    </div>)}
                </div>
            </div>
            <dl className="divide-y divide-white/10 border-y border-white/10">
                {features.map(([t, d]) => <div key={t} className="py-6">
                    <dt className="text-lg font-semibold text-white">{t}</dt>
                    <dd className="mt-1 max-w-xl leading-relaxed text-slate-400">{d}</dd>
                </div>)}
            </dl>
        </div>
    </section>
}
