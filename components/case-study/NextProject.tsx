"use client";

import { type MouseEvent, useRef } from "react";
import { usePageTransition } from "../transition/PageTransition";
import type { CardInfo } from "@/types/content";

const shapes: Record<CardInfo["tone"], string> = {
    mint: "rounded-full",
    orange: "rounded-[22%]",
    lime: "[clip-path:polygon(50%_0,100%_88%,0_88%)]",
};

type NextProjectProps = {
    slug: string;
    company: string;
    title: string;
    tone: CardInfo["tone"];
};

export function NextProject({ slug, company, title, tone }: NextProjectProps) {
    const go = usePageTransition();
    const shape = useRef<HTMLSpanElement>(null);
    const color = `var(--${tone})`;

    function open(event: MouseEvent<HTMLAnchorElement>) {
        if (event.metaKey || event.ctrlKey) return;
        const rect = shape.current?.getBoundingClientRect();
        const from = {
            kind: "circle" as const,
            x: rect ? rect.left + rect.width / 2 : innerWidth / 2,
            y: rect ? rect.top + rect.height / 2 : innerHeight / 2,
        };
        if (go(`/work/${slug}`, color, from)) event.preventDefault();
    }

    return (
        <a
            href={`/work/${slug}`}
            onClick={open}
            className="group page-container flex flex-col-reverse gap-6 pb-16 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:pb-24"
        >
            <span className="flex min-w-0 flex-col gap-3 sm:flex-[1_1_420px] sm:pt-24">
                <span className="font-mono text-xs text-muted uppercase sm:text-[13px]">
                    Next project · {company}
                </span>
                <span className="font-serif text-[clamp(30px,5vw,64px)] leading-[1.05] tracking-[-0.02em]">
                    {title}
                </span>
            </span>

            <span
                aria-hidden="true"
                className="relative flex w-32 shrink-0 justify-center self-end sm:mr-[6%] sm:self-start sm:w-40"
            >
                <span className="absolute top-3 right-[calc(50%+14px)] font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap text-muted uppercase transition-colors group-hover:text-accent sm:top-4 sm:text-xs">
                    Click me ↘
                </span>
                <span className="flex origin-top animate-[pendulum_3.6s_ease-in-out_infinite] flex-col items-center motion-reduce:animate-none">
                    <span className="h-20 w-px bg-ink sm:h-36" />
                    <span className="z-10 size-2 -translate-y-1 rounded-full bg-ink" />
                    <span
                        ref={shape}
                        style={{ background: color }}
                        className={`-mt-2 size-24 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-6 sm:size-32 ${shapes[tone]}`}
                    />
                </span>
            </span>
        </a>
    );
}
