import Image from "next/image";
import { mokaDay } from "@/data/moka";
import { Reveal } from "../ui/Reveal";

export function MokaDay() {
    return (
        <ol className="relative mx-auto flex max-w-[1000px] flex-col gap-14 before:absolute before:top-0 before:bottom-0 before:left-[21px] before:w-0.5 before:bg-ink sm:gap-20 md:before:left-1/2 md:before:-translate-x-1/2">
            {mokaDay.map((moment, index) => {
                const flipped = index % 2 === 1;
                return (
                    <li
                        key={moment.time}
                        className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-x-4 gap-y-4 md:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] md:gap-0"
                    >
                        <span
                            className={`z-10 row-span-2 self-start justify-self-center rounded-full bg-[var(--orange)] px-1.5 py-3 font-mono text-[11px] font-bold text-[#121712] [writing-mode:vertical-rl] md:row-span-1 md:col-start-2 md:row-start-1 md:self-center md:px-4 md:py-2.5 md:text-sm md:[writing-mode:horizontal-tb]`}
                        >
                            {moment.time}
                        </span>
                        <Reveal
                            className={`col-start-2 md:row-start-1 ${
                                flipped ? "md:col-start-1 md:text-right" : "md:col-start-3"
                            }`}
                        >
                            <h2 className="font-serif text-[clamp(30px,4vw,46px)] leading-none tracking-[-0.02em]">
                                {moment.title}
                            </h2>
                            <p
                                className={`mt-2 max-w-[30ch] text-muted ${flipped ? "md:ml-auto" : ""}`}
                            >
                                {moment.text}
                            </p>
                        </Reveal>
                        <Reveal
                            variant="card"
                            className={`col-start-2 md:row-start-1 ${
                                flipped ? "md:col-start-3" : "md:col-start-1 md:justify-self-end"
                            }`}
                        >
                            <div
                                className={`relative aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-3xl md:w-[340px] ${
                                    flipped ? "rotate-2" : "-rotate-2"
                                }`}
                            >
                                <Image
                                    src={moment.image}
                                    alt={moment.alt}
                                    fill
                                    sizes="(min-width: 768px) 340px, 80vw"
                                    className="object-cover"
                                />
                            </div>
                        </Reveal>
                    </li>
                );
            })}
        </ol>
    );
}
