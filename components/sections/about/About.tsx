import { ColorSection } from "../../ui/ColorSection";
import { Reveal } from "../../ui/Reveal";
import { RevealTitle } from "../../ui/RevealTitle";
import { MokaHi } from "./MokaHi";

export function About() {
    return (
        <ColorSection id="about" tone="lime">
            <div className="page-container flex flex-col gap-6 pt-14 pb-16 sm:gap-12 sm:pt-28 sm:pb-28 lg:flex-row">
                <div className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_340px]">
                    <RevealTitle className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
                        Nice to <em className="text-accent">meet you.</em>
                    </RevealTitle>
                </div>

                <div className="flex min-w-0 flex-col gap-5 text-[17px] leading-normal sm:text-[21px] lg:flex-[2_1_520px]">
                    <Reveal delay={120}>
                        <p>
                            I’m Andrea, but my friends call me{" "}
                            <em className="font-semibold text-accent">Andre</em>. I’m a full-stack
                            developer and I truly love what I do, yet my favorite part of the job
                            has always been the people.
                        </p>
                    </Reveal>
                    <Reveal delay={240}>
                        <p>
                            Every teammate, client and conversation along the way taught me
                            something. They are the reason I know what I know today and, in a way,
                            the reason you and I are meeting right now.
                        </p>
                    </Reveal>
                    <Reveal delay={360}>
                        <p>
                            That’s why I believe my value isn’t only in the code or in the products
                            I build. It’s in the heart I put into them, shaped by every person I’ve
                            met along the way. And now, that list includes you.
                        </p>
                    </Reveal>
                    <Reveal delay={480}>
                        <p>
                            I’d love for us to meet, online or over a coffee. And if not, thank you
                            for stopping by. I hope something wonderful happens to you today.{" "}
                            <MokaHi />, my dog, says hi!
                        </p>
                    </Reveal>
                </div>
            </div>
        </ColorSection>
    );
}
