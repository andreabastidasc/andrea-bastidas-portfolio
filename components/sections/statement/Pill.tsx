import type { ReactNode } from "react";

const tones = {
    mint: "bg-[var(--mint)] text-[var(--on-mint)]",
    orange: "bg-[var(--orange)] text-[#121712]",
    lime: "bg-[var(--lime)] text-[#121712]",
    outline: "border-[0.06em] border-ink",
};

type PillProps = {
    tone: keyof typeof tones;
    rotate: number;
    children: ReactNode;
};

export function Pill({ tone, rotate, children }: PillProps) {
    return (
        <span
            style={{ rotate: `${rotate}deg` }}
            className={`inline-block rounded-full px-[0.32em] pb-[0.08em] italic ${tones[tone]}`}
        >
            {children}
        </span>
    );
}
