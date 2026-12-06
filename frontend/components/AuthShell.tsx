import { ReactNode } from "react";
import { CheckFeature } from "./CheckFeature";

export default function AuthShell({ children }: { children: ReactNode }) {
    return <main className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
            <h1 className="max-w-md text-balance text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Join millions worldwide who <span className="text-brand-400">automate their work</span> with Rapidflow.
            </h1>
            <div className="mt-8 space-y-4">
                <CheckFeature label="Easy setup, no coding required" />
                <CheckFeature label="Free forever for core features" />
                <CheckFeature label="14-day trial of premium features & apps" />
            </div>
        </div>
        <div className="animate-fade-up [animation-delay:120ms]">
            {children}
        </div>
    </main>
}
