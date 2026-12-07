import Link from "next/link";

export default function Logo() {
    return <Link href="/" className="group flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-brand-500 shadow-lift transition-transform group-hover:scale-105">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#1a0f05" className="size-4">
                <path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.7L13.5 2Z" />
            </svg>
        </span>
        <span className="text-lg font-semibold tracking-tight text-white">
            rapid<span className="text-brand-400">flow</span>
        </span>
    </Link>
}
