import { education, languages } from "@/data/profile";

export function About() {
    return (
        <section
            id="about"
            className="page-container flex scroll-mt-6 flex-col gap-6 py-10 sm:gap-12 sm:py-24 lg:flex-row"
        >
            <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_340px]">
                <p className="font-mono text-[13px] text-muted">(05) ABOUT</p>
                <h2 className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
                    Product-minded, <em className="text-accent">detail-driven.</em>
                </h2>
            </div>

            <div className="flex min-w-0 flex-col gap-8 lg:flex-[2_1_520px]">
                <p className="text-[17px] leading-normal sm:text-[21px]">
                    I care about why a feature exists before how it’s built. I work closely with
                    design and business to define what matters, then own it end to end: interface,
                    services, cloud and tests, so it reaches users reliably. Lately, that means
                    turning LLMs and multi-agent systems into features people use every day.
                </p>

                <div className="grid gap-8 border-t border-line pt-6 sm:grid-cols-2">
                    <InfoList title="Education" items={education} />
                    <InfoList title="Languages" items={languages} />
                </div>
            </div>
        </section>
    );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
    return (
        <div className="flex flex-col gap-2">
            <h3 className="font-mono text-xs text-accent uppercase">{title}</h3>
            {items.map((item) => (
                <p key={item}>{item}</p>
            ))}
        </div>
    );
}
