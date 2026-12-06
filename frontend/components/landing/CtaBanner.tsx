"use client";

import { useRouter } from "next/navigation";
import { PrimaryButton } from "../buttons/PrimaryButton";

export default function CtaBanner() {
    const router = useRouter();
    return <section className="mx-auto max-w-7xl px-6 pb-28 pt-12">
        <div className="border-t border-white/10 pt-16 text-center">
            <div>
                <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">Give your repetitive work to Rapidflow</h2>
                <p className="mx-auto mt-4 max-w-lg text-lg text-slate-300">Build your first Zap in a couple of minutes. It is free to start.</p>
                <div className="mt-8 flex justify-center gap-4">
                    <PrimaryButton size="lg" onClick={() => router.push("/signup")}>Create your free account</PrimaryButton>
                    <PrimaryButton size="lg" variant="outline" onClick={() => router.push("/login")}>Log in</PrimaryButton>
                </div>
            </div>
        </div>
    </section>
}
