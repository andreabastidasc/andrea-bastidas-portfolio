import { site } from "@/data/site";
import { HeroHeadline, HeroDice, IntroCurtain } from "../hero";

export function Hero() {
    return (
        <section className="page-container flex flex-col items-center justify-center gap-10 pt-8 pb-12 sm:gap-12 sm:pt-12 lg:min-h-[calc(100svh-81px)] lg:flex-row lg:pb-16">
            <IntroCurtain />
            <div className="flex min-w-0 flex-col gap-6 sm:gap-8 lg:flex-[1_1_560px]">
                <p className="flex flex-col gap-2 font-mono font-medium tracking-[0.04em] uppercase">
                    <span className="text-xl font-bold text-ink sm:text-[28px] sm:leading-tight">
                        {site.name}
                    </span>
                    <span className="text-sm text-accent sm:text-base">
                        Full-stack developer · Frontend lead
                    </span>
                </p>
                <HeroHeadline />
                <p
                    style={{ animationDelay: "1.85s" }}
                    className="max-w-[480px] animate-rise text-base text-muted motion-reduce:animate-none sm:text-lg"
                >
                    I build products that feel easy for people and make sense for the business.
                </p>
            </div>
            <HeroDice />
        </section>
    );
}
