import { stack } from "@/data/profile";
import { SectionHeading } from "../ui/SectionHeading";

export function Stack() {
    return (
        <section id="stack" className="scroll-mt-6 border-y border-line bg-card">
            <div className="page-container flex flex-col gap-6 py-10 sm:gap-10 sm:py-22">
                <SectionHeading index="04" label="Stack">
                    The <em>toolbox</em>
                </SectionHeading>

                <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] border-t border-l border-line">
                    {stack.map((item) => (
                        <div
                            key={item.group}
                            className="flex flex-col gap-3 border-r border-b border-line p-4 sm:p-6"
                        >
                            <dt className="font-mono text-xs tracking-[0.04em] text-accent uppercase">
                                {item.group}
                            </dt>
                            <dd className="text-[15px] leading-normal sm:text-[17px]">
                                {item.items}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
