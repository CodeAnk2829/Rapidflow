"use client";

import Navbar from "@/components/Navbar";
import CreateButton from "@/components/buttons/CreateButton";
import Footer from "@/components/Footer";
import ZapTable from "@/components/ZapTable";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Zap } from "@/types/zap";

const BACKEND_URL = process.env.NEXT_PUBLIC_URL;

class AuthError extends Error {}

function useZaps() {
    const router = useRouter();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [zaps, setZaps] = useState<Zap[]>([]);
    const [attempt, setAttempt] = useState<number>(0);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.replace("/login");
            return;
        }

        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetch(`${BACKEND_URL}/api/v1/zap`, {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal
        })
        .then(async (res) => {
            if (res.status === 401 || res.status === 403) {
                throw new AuthError();
            }
            if (!res.ok) {
                throw new Error(`Request failed (${res.status})`);
            }
            const data = await res.json();
            setZaps(Array.isArray(data.zaps) ? data.zaps : []);
            setLoading(false);
        }).catch((err) => {
            if (controller.signal.aborted) return;
            if (err instanceof AuthError) {
                localStorage.removeItem("token");
                router.replace("/login");
                return;
            }
            setError(err instanceof TypeError
                ? "We couldn't reach the server. Check your connection and try again."
                : "Something went wrong while loading your zaps. Try again in a moment.");
            setLoading(false);
        });

        return () => controller.abort();
    }, [attempt, router])

    return {
        loading, error, zaps, retry: () => setAttempt((n) => n + 1)
    }
}


export default function ZapsPage() {
    const router = useRouter();
    const { loading, error, zaps, retry } = useZaps();

    return <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <main className="relative mx-auto w-full max-w-7xl flex-1 px-6 py-10">
            <div className="flex flex-wrap items-end justify-between gap-4 animate-fade-up">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">Your Zaps</h1>
                    <p className="mt-1.5 text-sm text-slate-400">
                        {loading ? "Loading your automations…" : error ? "Couldn't load your automations" : `${zaps.length} ${zaps.length === 1 ? "automation" : "automations"}`}
                    </p>
                </div>
                <CreateButton onClick={() => {
                    router.push("/zap/create");
                }} />
            </div>

            <div className="mt-8 animate-fade-up [animation-delay:100ms]">
                {loading ? <ZapTableSkeleton /> : error ? <ErrorState message={error} onRetry={retry} /> : zaps.length === 0
                    ? <EmptyState onCreate={() => router.push("/zap/create")} />
                    : <ZapTable zaps={zaps} />}
            </div>
        </main>
        <Footer />
    </div>
}

function ZapTableSkeleton() {
    return <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface/80">
        {[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-6 border-b border-white/5 px-6 py-5 last:border-0">
            <div className="skeleton h-4 w-48" />
            <div className="skeleton h-7 w-24" />
            <div className="skeleton ml-auto h-6 w-20 rounded-full" />
        </div>)}
    </div>
}

function ErrorState({ message, onRetry }: { message: string, onRetry: () => void }) {
    return <div role="alert" className="flex flex-col items-center rounded-2xl border border-red-400/20 bg-surface/50 px-6 py-16 text-center">
        <h2 className="text-lg font-semibold text-white">Couldn&apos;t load your zaps</h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-400">{message}</p>
        <button type="button" onClick={onRetry} className="mt-6 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400">
            Try again
        </button>
    </div>
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
    return <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-surface/50 px-6 py-20 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-500/10 ring-1 ring-brand-400/30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="size-7 text-brand-300">
                <path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.7L13.5 2Z" />
            </svg>
        </span>
        <h2 className="mt-5 text-lg font-semibold text-white">No Zaps yet</h2>
        <p className="mt-1.5 max-w-sm text-sm text-slate-400">Connect a trigger to an action and let Rapidflow do the busywork for you.</p>
        <div className="mt-6"><CreateButton onClick={onCreate} /></div>
    </div>
}
