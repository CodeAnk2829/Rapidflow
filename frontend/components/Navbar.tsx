"use client";

import { useRouter } from "next/navigation";
import { LinkButton } from "./buttons/LinkButton"
import Logo from "./Logo";

export default function Navbar() {
    const router = useRouter();

    return <header className="sticky top-0 z-40 h-16 border-b border-white/5 bg-background/70 backdrop-blur-xl">
        <div className="flex h-full items-center justify-between px-6">
            <div className="flex items-center gap-8">
                <Logo />
                <nav className="hidden items-center gap-1 sm:flex">
                    <LinkButton onClick={() => router.push("/zaps")}>Zaps</LinkButton>
                </nav>
            </div>
            <button
                type="button"
                aria-label="Account"
                onClick={() => { localStorage.removeItem("token"); router.push("/login"); }}
                title="Log out"
                className="grid size-9 place-items-center rounded-full bg-brand-500 text-[#1a0f05] ring-2 ring-white/10 transition hover:ring-brand-400/60"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    </header>
}
