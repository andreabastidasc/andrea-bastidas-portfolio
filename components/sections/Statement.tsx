"use client";

import { type ReactNode, useRef } from "react";
import { Beat, type BeatState, Pill, useScrollProgress } from "../statement";

const beats: ReactNode[] = [
    <>
        I{" "}
        <Pill tone="mint" rotate={-2.5}>
            notice
        </Pill>{" "}
        what people need,
    </>,
    <>
        <Pill tone="orange" rotate={2}>
            think
        </Pill>{" "}
        business &amp; product first,
    </>,
    <>
        and{" "}
        <Pill tone="lime" rotate={-1.5}>
            create
        </Pill>{" "}
        products
    </>,
    <>
        <Pill tone="outline" rotate={1.5}>
            people enjoy
        </Pill>
        .
    </>,
];

function stateFor(index: number, active: number): BeatState {
    if (index < active - 1) return "settled";
    if (index === active - 1) return "entering";
    return "hidden";
}

export function Statement() {
    const ref = useRef<HTMLElement>(null);
    const progress = useScrollProgress(ref, 0.6);
    const active = Math.min(beats.length, Math.floor(progress * (beats.length + 0.6) + 0.7));

    return (
        <section
            ref={ref}
            aria-label="What I do"
            className="relative h-[260svh] motion-reduce:h-auto lg:h-[300vh]"
        >
            <div className="sticky top-[20svh] flex h-[60svh] items-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-16 lg:top-0 lg:h-screen lg:motion-reduce:py-24">
                <p className="page-container text-center font-serif text-[clamp(30px,4.8vw,72px)] leading-[1.15] tracking-[-0.025em]">
                    {beats.map((beat, index) => (
                        <span key={index}>
                            <Beat state={stateFor(index, active)}>{beat}</Beat>{" "}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    );
}
