const steps = [
    { title: "Pick a trigger", body: "Choose the event that starts your Zap, like a webhook arriving from another system." },
    { title: "Add actions", body: "Chain as many actions as you need, such as sending an email, and reorder them any time." },
    { title: "Turn it on", body: "Save your Zap and it runs by itself every time the trigger fires." },
];

export default function HowItWorks() {
    return <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">From idea to running automation in minutes</h2>
            <p className="mt-3 text-lg text-slate-400">You describe what should happen. Rapidflow handles the rest.</p>
        </div>
        <dl className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {steps.map((s) => <div key={s.title} className="border-t-2 border-brand-500/60 pt-5">
                <dt className="text-xl font-semibold text-white">{s.title}</dt>
                <dd className="mt-2 leading-relaxed text-slate-400">{s.body}</dd>
            </div>)}
        </dl>
    </section>
}
