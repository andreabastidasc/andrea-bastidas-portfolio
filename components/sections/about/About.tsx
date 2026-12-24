import { MokaHi } from "./MokaHi";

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

            <div className="flex min-w-0 flex-col gap-5 text-[17px] leading-normal sm:text-[21px] lg:flex-[2_1_520px]">
                <p>
                    I’m Andrea, but my friends call me{" "}
                    <em className="font-semibold text-accent">Andre</em>. I’m a full-stack developer
                    and I truly love what I do, yet my favorite part of the job has always been the
                    people.
                </p>
                <p>
                    Every teammate, client and conversation along the way taught me something. They
                    are the reason I know what I know today and, in a way, the reason you and I are
                    meeting right now.
                </p>
                <p>
                    That’s why I believe my value isn’t only in the code or in the products I build.
                    It’s in the heart I put into them, shaped by every person I’ve met along the
                    way. And now, that list includes you.
                </p>
                <p>
                    I’d love for us to meet, online or over a coffee. And if not, thank you for
                    stopping by. I hope something wonderful happens to you today. <MokaHi />, my
                    dog, says hi!
                </p>
            </div>
        </section>
    );
}
