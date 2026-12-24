import type { ReactNode } from "react";
import { RevealTitle } from "./RevealTitle";

export function SectionHeading({ children }: { children: ReactNode }) {
    return (
        <RevealTitle className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
            {children}
        </RevealTitle>
    );
}
