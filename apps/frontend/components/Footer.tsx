import Link from "next/link";
import Logo from "./Logo";

const columns = [
    { title: "Product", links: [["Zaps", "/zaps"], ["Create a Zap", "/zap/create"], ["Sign up", "/signup"], ["Log in", "/login"]] },
];

export default function Footer() {
    return <footer className="relative border-t border-white/10 bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[1.4fr_1fr]">
            <div>
                <Logo />
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                    Connect your apps and let routine work run itself, without glue code or a server of your own.
                </p>
            </div>
            {columns.map((col) => <nav key={col.title} aria-label={col.title}>
                <h3 className="text-sm font-semibold text-white">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                    {col.links.map(([label, href]) => <li key={label}>
                        <Link href={href} className="text-sm text-slate-400 transition-colors hover:text-white">{label}</Link>
                    </li>)}
                </ul>
            </nav>)}
        </div>
        <div className="border-t border-white/5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-slate-400">
                <span>© {new Date().getFullYear()} Rapidflow. All rights reserved.</span>
            </div>
        </div>
    </footer>
}
