const cases = [
    ["Send a welcome email", "When a new user signs up, email them right away."],
    ["Alert your team", "Post to a channel when an order or payment comes in."],
    ["Sync your data", "Pass events from one system to the next without copy and paste."],
    ["Trigger payments", "Kick off a transfer when a condition is met."],
];

export default function UseCases() {
    return <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">Start with something small</h2>
        <p className="mt-3 max-w-xl text-lg text-slate-400">Most teams begin with one chore they are tired of doing by hand. Here are a few popular ones.</p>
        <ul className="mt-12 border-t border-white/10">
            {cases.map(([t, d]) => <li key={t} className="group grid gap-2 border-b border-white/10 py-7 sm:grid-cols-[1fr_1.2fr] sm:items-baseline sm:gap-10">
                <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-brand-300">{t}</h3>
                <p className="text-slate-400">{d}</p>
            </li>)}
        </ul>
    </section>
}
