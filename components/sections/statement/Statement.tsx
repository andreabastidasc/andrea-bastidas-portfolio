"use client";

import { type ReactNode, useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Beat, type BeatState, Pill } from ".";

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
    const progress = useScrollProgress(ref, 0.85);
    const active = Math.min(beats.length, Math.floor(progress * (beats.length + 0.6) + 0.65));

    return (
        <section
            ref={ref}
            aria-label="What I do"
            className="relative mb-16 h-[260svh] pt-[15svh] lg:pt-[22vh] motion-reduce:h-auto sm:mb-20 lg:mb-28 lg:h-[300vh]"
        >
            <div className="sticky top-[30svh] py-6 motion-reduce:static motion-reduce:py-16 lg:top-[38vh] lg:motion-reduce:py-24">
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
