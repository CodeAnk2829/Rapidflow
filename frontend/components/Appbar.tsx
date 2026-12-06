"use client";

import { useRouter } from "next/navigation";
import { LinkButton } from "./buttons/LinkButton"
import { PrimaryButton } from "./buttons/PrimaryButton";
import Logo from "./Logo";

export default function Appbar() {
    const router = useRouter();

    return <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <Logo />
            <nav className="flex items-center gap-1">
                <LinkButton onClick={() => router.push("/login")}>Log in</LinkButton>
                <PrimaryButton size="sm" styles="ml-2" onClick={() => router.push("/signup")}>
                    Sign up
                </PrimaryButton>
            </nav>
        </div>
    </header>
}
