"use client";

import type { MouseEvent } from "react";
import { usePageTransition } from "../../transition/PageTransition";
import type { Project } from "@/types/content";
import { CardArt } from "./CardArt";

const tones = {
    mint: "bg-[var(--mint)] text-[var(--on-mint)]",
    orange: "bg-[var(--orange)] text-[#121712]",
    lime: "bg-[var(--lime)] text-[#121712]",
};

type ProjectCardProps = {
    project: Project;
    style?: React.CSSProperties;
};

export function ProjectCard({ project, style }: ProjectCardProps) {
    const go = usePageTransition();
    const href = `/work/${project.slug}`;

    function open(event: MouseEvent<HTMLAnchorElement>) {
        if (event.metaKey || event.ctrlKey) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (go(href, `var(--${project.card.tone})`, { kind: "rect", rect })) event.preventDefault();
    }

    return (
        <a
            href={href}
            onClick={open}
            style={style}
            className={`group block h-full origin-top rounded-[28px] p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] outline-offset-4 will-change-transform motion-reduce:transform-none! motion-reduce:filter-none! sm:p-7 ${tones[project.card.tone]}`}
        >
            <div className="flex h-full flex-col gap-5 lg:grid lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10">
                <div className="flex items-center justify-between font-mono text-[11px] font-medium tracking-[0.06em] uppercase sm:text-xs lg:col-span-2">
                    <span>{project.company}</span>
                    <span className="opacity-60">{project.years}</span>
                </div>

                <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-[#121712]/10 lg:row-start-2">
                    <div className="absolute inset-0">
                        <CardArt art={project.card.art} />
                    </div>
                </div>

                <div className="flex flex-col gap-3 lg:row-start-2 lg:justify-end lg:pb-2">
                    <h3 className="font-serif text-[clamp(28px,4vw,52px)] leading-[1.02] tracking-[-0.02em]">
                        {project.title}
                    </h3>
                    <p className="font-mono text-[11px] tracking-[0.04em] uppercase opacity-70 sm:text-xs">
                        {project.card.tags}
                    </p>
                    <span className="mt-3 inline-flex w-fit items-center gap-3 rounded-full bg-[#121712] px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.06em] text-white uppercase transition-transform duration-300 group-hover:scale-[1.04] sm:px-8 sm:py-4 sm:text-base">
                        See more
                        <span className="text-lg leading-none transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                            →
                        </span>
                    </span>
                </div>
            </div>
        </a>
    );
}
