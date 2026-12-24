import { earlierExperience, jobs } from "@/data/experience";
import { SectionHeading } from "../ui/SectionHeading";

export function Experience() {
    return (
        <section
            id="experience"
            className="page-container flex scroll-mt-6 flex-col gap-6 py-10 sm:gap-10 sm:py-18"
        >
            <SectionHeading index="03" label="Where I’ve worked">
                Experience
            </SectionHeading>

            <div className="grid border-t border-ink lg:grid-cols-3">
                {jobs.map((job) => (
                    <article
                        key={job.company}
                        className="flex min-w-0 flex-col gap-3 border-b border-line py-6 sm:gap-3.5 sm:py-7 lg:border-r lg:border-b-0 lg:pr-7 lg:[&:not(:first-child)]:pl-7 lg:last:border-r-0"
                    >
                        <p className="font-mono text-xs text-accent">{job.years}</p>
                        <h3 className="font-serif text-[32px] leading-none sm:text-[38px]">
                            {job.company}
                        </h3>
                        <p className="text-sm font-semibold">{job.role}</p>
                        <p className="font-mono text-xs text-muted">{job.about}</p>
                        <ul className="flex list-disc flex-col gap-2.5 pl-4.5 text-sm text-muted sm:text-[15px]">
                            {job.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>

            <p className="text-sm text-muted">{earlierExperience}</p>
        </section>
    );
}
