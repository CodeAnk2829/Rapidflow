"use client";

import { useRouter } from "next/navigation";
import React, { useState, FormEvent, useEffect } from "react"
import { Input } from "./Input";
import { PrimaryButton } from "./buttons/PrimaryButton";
import Link from "next/link";

// TODO: ensure form validation
// TODO: fix localStorage error as page is making backend call again when isClient change

export function SignupComponent() {
    const BACKEND_URL = process.env.NEXT_PUBLIC_URL;

    const router = useRouter();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isClient, setIsClient] = useState(false);


    useEffect(() => {
        setIsClient(typeof window !== "undefined");
    }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const form = new FormData(e.currentTarget);
            const formData = Object.fromEntries(form.entries());

            const response = await fetch(`${BACKEND_URL}/api/v1/user/signup`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
    
            const data = await response.json().catch(() => null);
            if (!response.ok) {
                throw new Error(data?.Error ?? "Failed to submit the data. Please try again.")
            }
            if (isClient) {
                localStorage.setItem("token", data.token);
            }
            router.push("/zaps");

        } catch(error) {
            // @ts-expect-error/failed-submit-details
            setError(error.message);
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    return <div className="rounded-3xl border border-white/10 bg-surface/80 p-8 shadow-card backdrop-blur-xl sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">Create your account</h2>
        <p className="mt-1.5 text-sm text-slate-400">Start automating in under two minutes.</p>

        {error && <div role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300 animate-fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 size-4 shrink-0">
                <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
            </svg>
            {error}
        </div>}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <Input type="text" name="name" id="name" placeholder="Jane Doe" label="Full name" autoComplete="name" />
            <Input type="email" name="username" id="username" placeholder="you@company.com" label="Email" autoComplete="email" />
            <Input type="password" name="password" id="password" placeholder="Create a password" label="Password" autoComplete="new-password" />
            <PrimaryButton type="submit" size="lg" fullWidth disabled={isLoading}>
                {isLoading ? "Please wait…" : "Create account"}
            </PrimaryButton>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account? <Link href="/login" className="font-medium text-brand-300 hover:text-brand-200 hover:underline">Log in</Link>
        </p>
    </div>
}
