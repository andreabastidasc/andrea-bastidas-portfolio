import type { ReactNode } from "react";

export type BeatState = "hidden" | "entering" | "settled";

const states: Record<BeatState, string> = {
    hidden: "scale-[1.8] opacity-0 blur-md",
    entering: "scale-100 opacity-100 blur-0",
    settled: "scale-100 opacity-100 blur-0",
};

export function Beat({ state, children }: { state: BeatState; children: ReactNode }) {
    return (
        <span
            className={`inline-block origin-center transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none ${states[state]}`}
        >
            {children}
        </span>
    );
}
