"use client";

import { ReactNode } from "react";

export const LinkButton = ({ children, onClick }: {
    children: ReactNode,
    onClick: () => void
}) => {
    return <button
        type="button"
        onClick={onClick}
        className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
    >
        {children}
    </button>
}
