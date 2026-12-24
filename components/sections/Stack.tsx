import { stack } from "@/data/profile";
import { ColorSection } from "../ui/ColorSection";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Stack() {
    return (
        <ColorSection id="stack" tone="ink">
            <div className="page-container flex flex-col gap-6 py-14 sm:gap-10 sm:py-28">
                <SectionHeading>
                    The <em>toolbox</em>
                </SectionHeading>

                <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] border-t border-l border-line">
                    {stack.map((item, index) => (
                        <Reveal
                            key={item.group}
                            delay={index * 90}
                            className="flex flex-col gap-3 border-r border-b border-line p-4 sm:p-6"
                        >
                            <dt className="font-mono text-xs tracking-[0.04em] text-accent uppercase">
                                {item.group}
                            </dt>
                            <dd className="text-[15px] leading-normal sm:text-[17px]">
                                {item.items}
                            </dd>
                        </Reveal>
                    ))}
                </dl>
            </div>
        </ColorSection>
    );
}
