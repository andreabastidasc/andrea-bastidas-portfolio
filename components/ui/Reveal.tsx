"use client";

import { type ReactNode, useRef } from "react";
import { useInView } from "@/hooks/useInView";

const variants = {
    rise: "translate-y-8 opacity-0",
    card: "translate-y-20 scale-[0.94] opacity-0",
};

type RevealProps = {
    children: ReactNode;
    delay?: number;
    variant?: keyof typeof variants;
    className?: string;
};

export function Reveal({ children, delay = 0, variant = "rise", className = "" }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-[opacity,translate,scale,filter] duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                inView
                    ? ""
                    : `${variants[variant]} motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-none`
            } ${className}`}
        >
            {children}
        </div>
    );
}
