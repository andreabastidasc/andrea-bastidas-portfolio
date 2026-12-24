import { languages } from "@/data/profile";

export function About() {
    return (
        <section
            id="about"
            className="page-container flex scroll-mt-6 flex-col gap-6 py-10 sm:gap-12 sm:py-24 lg:flex-row"
        >
            <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_340px]">
                <h2 className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
                    Nice to <em className="text-accent">meet you.</em>
                </h2>
            </div>

            <div className="flex min-w-0 flex-col gap-8 lg:flex-[2_1_520px]">
                <div className="flex flex-col gap-5 text-[17px] leading-normal sm:text-[21px]">
                    <p>
                        I’m Andrea! I started out as a web development tutor, then moved into
                        frontend at an agency and a software factory, and later took on the whole
                        stack. For more than five years I’ve built products for teams in{" "}
                        <span className="text-accent">agtech, e-commerce, healthcare and AI</span>,
                        working with clients across Latin America and beyond.
                    </p>
                    <p>
                        Product still shapes how I build. Before writing a line of code, I want to
                        know who it’s for and what it changes for the business. I love small teams
                        where I can sit in product meetings, help shape the plan and then build it
                        end to end, from the interface to the AI agents behind it.
                    </p>
                    <p className="text-muted">
                        Away from the screen, you’ll usually find me with a coffee, a board game and
                        Moka, my dog, supervising.
                    </p>
                </div>

                <div className="border-t border-line pt-6">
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
