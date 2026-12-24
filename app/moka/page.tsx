import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MokaDay } from "@/components/moka/MokaDay";
import { Reveal } from "@/components/ui/Reveal";
import { PawTrail } from "@/components/ui/PawTrail";
import { RevealTitle } from "@/components/ui/RevealTitle";
import { site } from "@/data/site";

export const metadata: Metadata = {
    title: `Meet Moka | ${site.name}`,
    description: "Some pictures of my dog, just because.",
};

export default function MokaPage() {
    return (
        <main>
            <section className="page-container flex items-center justify-between gap-10 pt-16 pb-20 sm:pt-28 sm:pb-32">
                <RevealTitle className="max-w-[12ch] font-serif text-[clamp(44px,9vw,120px)] leading-[1.02] tracking-[-0.02em]">
                    Here are some pictures of my dog. <em className="text-accent">Just because.</em>
                </RevealTitle>
                <PawTrail className="hidden w-[clamp(220px,28vw,380px)] shrink-0 text-accent md:block" />
            </section>

            <section className="page-container flex flex-col gap-10 pb-24 sm:pb-40 lg:flex-row lg:items-center lg:gap-20">
                <Reveal variant="card" className="lg:flex-[1_1_0]">
                    <div className="relative aspect-[4/3] -rotate-1 overflow-hidden rounded-[28px]">
                        <Image
                            src="/moka/peek.webp"
                            alt="Moka and Andrea resting their heads on a blanket"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                            priority
                        />
                    </div>
                </Reveal>
                <div className="flex flex-col gap-5 text-[19px] leading-normal sm:text-[23px] lg:flex-[1_1_0]">
                    <Reveal>
                        <p>
                            Hi, I’m <em className="font-semibold text-accent">Moka</em>. I’m a
                            rescue dog, born in La Matanza, Buenos Aires, with zero plans and a lot
                            of fur.
                        </p>
                    </Reveal>
                    <Reveal delay={120}>
                        <p>
                            Then my mom rescued me. Now I work from home, never miss a meeting and
                            visit coworks in Palermo. Mostly for the snacks.
                        </p>
                    </Reveal>
                    <Reveal delay={240}>
                        <p className="text-muted">Here’s what a normal day looks like.</p>
                    </Reveal>
                </div>
            </section>

            <section className="page-container pb-24 sm:pb-40">
                <MokaDay />
            </section>

            <section className="page-container flex justify-center pb-24 sm:pb-32">
                <Link
                    href="/"
                    className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-mono text-sm font-semibold tracking-[0.06em] text-paper uppercase transition-transform hover:scale-[1.04]"
                >
                    ← Back to Andrea
                </Link>
            </section>
        </main>
    );
}
