import type { ReactNode } from "react";

export type BeatState = "hidden" | "entering" | "settled";

const states: Record<BeatState, string> = {
    hidden: "translate-y-[0.5em] -rotate-3 scale-[1.6] opacity-0 blur-md",
    entering: "translate-y-0 rotate-0 scale-100 opacity-100 blur-0",
    settled: "translate-y-0 rotate-0 scale-100 opacity-100 blur-0",
};

export function Beat({ state, children }: { state: BeatState; children: ReactNode }) {
    return (
        <span
            className={`block origin-center text-balance transition-[transform,translate,rotate,scale,opacity,filter] duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] sm:inline-block motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:transition-none ${states[state]}`}
        >
            {children}
        </span>
    );
}
