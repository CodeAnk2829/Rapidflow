"use client";

import { ReactNode } from "react";

const variants = {
    solid: "bg-brand-500 text-[#1a0f05] shadow-lift hover:bg-brand-400",
    outline: "border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10 hover:border-white/25",
    ghost: "text-slate-300 hover:text-white hover:bg-white/5",
};

const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
};

export const PrimaryButton = ({ children, onClick, variant = "solid", size = "md", styles = "", type = "button", disabled, fullWidth }: {
    children: ReactNode,
    onClick?: () => void,
    variant?: keyof typeof variants,
    size?: keyof typeof sizes,
    styles?: string,
    type?: "button" | "submit",
    disabled?: boolean,
    fullWidth?: boolean
}) => {
    return <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${styles}`}
    >
        {children}
    </button>
}
