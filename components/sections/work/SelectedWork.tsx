"use client";

import { useRef } from "react";
import { projects } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";
import { SectionHeading } from "../../ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { useStackProgress } from "./useStackProgress";

const tilts = [-2, 1.6, -1.2];

function coveredStyle(index: number, active: number): React.CSSProperties {
    const depth = Math.min(Math.max(active - index, 0), 2);
    if (depth === 0) return {};
    return {
        transform: `scale(${1 - depth * 0.05}) rotate(${tilts[index % tilts.length] * Math.min(depth, 1)}deg)`,
        filter: `brightness(${1 - depth * 0.22})`,
    };
}

export function SelectedWork() {
    const list = useRef<HTMLUListElement>(null);
    const active = useStackProgress(list, projects.length);

    return (
        <section
            id="work"
            className="page-container flex scroll-mt-6 flex-col gap-8 pt-32 pb-32 sm:gap-12 sm:pt-48 sm:pb-52"
        >
            <SectionHeading>
                My <em>journey</em>
            </SectionHeading>

            <ul ref={list} className="flex flex-col gap-[14svh]">
                {projects.map((project, index) => (
                    <li
                        key={project.slug}
                        style={{ top: `calc(12svh + ${index * 14}px)` }}
                        className="sticky h-[min(76svh,640px)] motion-reduce:static"
                    >
                        <Reveal variant="card" className="h-full">
                            <ProjectCard project={project} style={coveredStyle(index, active)} />
                        </Reveal>
                    </li>
                ))}
            </ul>

            <p className="max-w-[640px] text-sm text-muted">
                Client and company code is private. I’m happy to walk you through the architecture,
                trade-offs and results of any of these projects in a call.
            </p>
        </section>
    );
}
