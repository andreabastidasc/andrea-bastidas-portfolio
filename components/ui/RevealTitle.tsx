"use client";

import { type ReactNode, useRef } from "react";
import { useInView } from "@/hooks/useInView";

type RevealTitleProps = {
    children: ReactNode;
    className?: string;
};

export function RevealTitle({ children, className = "" }: RevealTitleProps) {
    const ref = useRef<HTMLHeadingElement>(null);
    const inView = useInView(ref);

    return (
        <h2 ref={ref} className={`overflow-hidden pb-[0.14em] ${className}`}>
            <span
                className={`block transition-[translate,rotate] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:transition-none ${
                    inView ? "translate-y-0 rotate-0" : "translate-y-[110%] rotate-2"
                }`}
            >
                {children}
            </span>
        </h2>
    );
}
