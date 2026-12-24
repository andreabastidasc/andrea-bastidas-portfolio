import Link from "next/link";
import { projects } from "@/data/projects";
import { SectionHeading } from "../ui/SectionHeading";

export function SelectedWork() {
    return (
        <section
            id="work"
            className="page-container flex scroll-mt-6 flex-col gap-6 pt-10 pb-8 sm:gap-10 sm:pt-24 sm:pb-12"
        >
            <SectionHeading index="02" label="2021 → 2026">
                Selected <em>work</em>
            </SectionHeading>

            <ul className="border-t border-ink">
                {projects.map((project) => (
                    <li key={project.slug}>
                        <Link
                            href={`/work/${project.slug}`}
                            className="group flex flex-wrap items-baseline gap-x-8 gap-y-3 border-b border-line py-6 transition-colors sm:gap-y-4 sm:py-8 hover:bg-card sm:px-3"
                        >
                            <span className="font-mono text-[13px] text-accent sm:w-12">
                                {project.index}
                            </span>
                            <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2.5">
                                <h3 className="font-serif text-2xl leading-[1.1] tracking-[-0.01em] sm:text-[34px] sm:leading-[1.05]">
                                    {project.title}
                                </h3>
                                <p className="max-w-[620px] text-[15px] text-muted sm:text-base">
                                    {project.summary}
                                </p>
                            </div>
                            <div className="flex flex-[1_1_220px] flex-col gap-1.5 font-mono text-xs text-muted">
                                <span className="text-ink">
                                    {project.company} · {project.years}
                                </span>
                                <span>{project.stack.join(" · ")}</span>
                            </div>
                            <span
                                aria-hidden="true"
                                className="hidden text-2xl transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent sm:inline-block"
                            >
                                →
                            </span>
                        </Link>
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
