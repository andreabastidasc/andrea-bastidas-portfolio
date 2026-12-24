import type { ReactNode } from "react";

export function SectionHeading({ children }: { children: ReactNode }) {
    return (
        <h2 className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
            {children}
        </h2>
    );
}
