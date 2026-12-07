const faqs = [
    ["What is a Zap?", "A Zap is an automation made of one trigger and one or more actions. When the trigger happens, the actions run in order."],
    ["Do I need to know how to code?", "No. You build Zaps by choosing apps on a visual canvas. If you do write code, a Zap can also be started by sending an HTTP POST to its webhook URL."],
    ["Can a Zap have more than one action?", "Yes. Select Add action on the canvas to chain as many steps as you need."],
    ["Is it free?", "Core features are free to start. Pricing for anything beyond that is not set yet."],
];

export default function Faq() {
    return <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-white sm:text-4xl">Questions, answered</h2>
        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-surface/60">
            {faqs.map(([q, a]) => <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-white">
                    {q}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-45 group-open:text-brand-300">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
                    </svg>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-400">{a}</p>
            </details>)}
        </div>
    </section>
}
