import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block } from "@/components/case-study/Block";
import { Products } from "@/components/case-study/Products";
import { Screenshot } from "@/components/case-study/Screenshot";
import { getNextProject, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

type CaseStudyProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);
    return project
        ? { title: `${project.company} case study | ${site.name}`, description: project.lead }
        : {};
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();
    const next = getNextProject(slug);

    return (
        <main>
            <section className="page-container flex flex-col gap-5 pt-8 pb-8 sm:gap-7 sm:pt-16 sm:pb-12">
                <Link
                    href="/#work"
                    className="link-underline w-fit text-sm text-muted hover:text-accent"
                >
                    ← Back to all work
                </Link>
                <p className="font-mono text-xs text-accent uppercase sm:text-[13px]">
                    Case study {project.index} · {project.company}
                </p>
                <h1 className="max-w-[1000px] font-serif text-[clamp(36px,6vw,84px)] leading-[1.02] tracking-[-0.025em]">
                    {project.title}
                </h1>
                <p className="max-w-[720px] text-[17px] text-muted sm:text-xl">{project.lead}</p>
            </section>

            <section className="page-container">
                <dl className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
                    {project.meta.map((item) => (
                        <div
                            key={item.label}
                            className="flex min-w-0 flex-col gap-1.5 border-b border-line py-4 sm:pr-5"
                        >
                            <dt className="font-mono text-[11px] text-muted uppercase">
                                {item.label}
                            </dt>
                            <dd className="text-[15px]">{item.value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {project.screenshots && (
                <section className="page-container grid gap-4 pt-10 sm:gap-6 lg:grid-cols-[2fr_1fr]">
                    <Screenshot shot={project.screenshots[0]} />
                    <Screenshot shot={project.screenshots[1]} />
                </section>
            )}

            <section className="page-container flex flex-col gap-14 pt-12 sm:gap-20 sm:pt-20">
                <Block
                    title={
                        <>
                            The <em>context</em>
                        </>
                    }
                >
                    <p className="text-justify hyphens-auto text-[17px] sm:text-[19px]">
                        {project.context}
                    </p>
                </Block>

                {project.challenge && (
                    <Block
                        title={
                            <>
                                The <em>challenge</em>
                            </>
                        }
                    >
                        <p className="text-justify hyphens-auto text-[17px] text-muted sm:text-[19px]">
                            {project.challenge}
                        </p>
                    </Block>
                )}

                {project.role && (
                    <Block
                        title={
                            <>
                                My <em>role</em>
                            </>
                        }
                    >
                        <NumberedList items={project.role} />
                    </Block>
                )}

                {project.products && <Products products={project.products} />}

                {project.contributions && (
                    <Block
                        title={
                            <>
                                What I <em>did</em>
                            </>
                        }
                    >
                        <NumberedList items={project.contributions} />
                    </Block>
                )}

                <div className="flex flex-col gap-5 sm:gap-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                        <h2 className="font-serif text-[32px] leading-[1.05] sm:text-[40px]">
                            How it <em>fits together</em>
                        </h2>
                        <p className="font-mono text-xs text-muted">
                            Simplified, no internal details
                        </p>
                    </div>
                    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {project.flow.map((step) => (
                            <li
                                key={step.title}
                                className="flex min-w-0 flex-col gap-2 rounded-xl border border-ink p-4 sm:p-5"
                            >
                                <p className="font-mono text-[11px] text-accent uppercase">
                                    {step.kicker}
                                </p>
                                <p className="font-serif text-2xl leading-[1.1]">{step.title}</p>
                                <p className="text-[13px] text-muted">{step.detail}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <Block
                    title={
                        <>
                            The <em className="text-accent">impact</em>
                        </>
                    }
                >
                    <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] sm:gap-4">
                        {project.impact.map((item) => (
                            <div
                                key={item.headline}
                                className="flex flex-col gap-2 rounded-xl bg-card p-5"
                            >
                                <p className="font-serif text-2xl leading-[1.1] sm:text-[28px]">
                                    {item.headline}
                                </p>
                                <p className="text-sm text-muted">{item.detail}</p>
                            </div>
                        ))}
                    </div>
                </Block>

                <p className="rounded-xl border border-line px-5 py-4 text-[15px] text-muted sm:px-6 sm:py-5">
                    The code for this project is private. I’m happy to walk through the
                    architecture, trade-offs and results in a call:{" "}
                    <a
                        href={`mailto:${site.email}`}
                        className="link-underline break-all text-ink hover:text-accent"
                    >
                        {site.email}
                    </a>
                </p>
            </section>

            <section className="mt-16 border-t border-ink sm:mt-24">
                <Link
                    href={`/work/${next.slug}`}
                    className="group page-container block pt-10 pb-12 sm:pt-14 sm:pb-18"
                >
                    <p className="mb-3 font-mono text-xs text-muted uppercase sm:text-[13px]">
                        Next project · {next.company}
                    </p>
                    <p className="font-serif text-[clamp(30px,5vw,64px)] leading-[1.05] tracking-[-0.02em]">
                        {next.title}{" "}
                        <span
                            aria-hidden="true"
                            className="inline-block text-accent transition-transform duration-300 group-hover:translate-x-2"
                        >
                            →
                        </span>
                    </p>
                </Link>
            </section>
        </main>
    );
}

function NumberedList({ items }: { items: string[] }) {
    return (
        <ol className="flex flex-col border-t border-line">
            {items.map((text, index) => (
                <li
                    key={text}
                    className="flex gap-4 border-b border-line py-4 text-base sm:gap-5 sm:text-[17px]"
                >
                    <span className="w-7 shrink-0 pt-0.5 font-mono text-[13px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-justify hyphens-auto">{text}</span>
                </li>
            ))}
        </ol>
    );
}
