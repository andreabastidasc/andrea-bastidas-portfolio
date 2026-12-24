"use client";

import { funFacts } from "@/data/dice";
import { Die, diceStyles, useDiceRoll } from "./dice";

const dice = [
    {
        offset: "",
        spin: "-160deg",
        delay: 2.0,
        phase: 0,
        turns: [2, 1] as [number, number],
        tilt: "rotateX(-24deg) rotateY(30deg)",
    },
    {
        offset: "mt-[18%]",
        spin: "120deg",
        delay: 2.2,
        phase: 1.4,
        turns: [1, 2] as [number, number],
        tilt: "rotateX(-20deg) rotateY(-34deg) rotateZ(6deg)",
    },
];

export function HeroDice() {
    const { values, rolling, rolls, fact, doubles, roll } = useDiceRoll([5, 3], funFacts.length);

    return (
        <div className="flex w-full max-w-[560px] min-w-0 flex-col items-center gap-4 sm:gap-12 lg:flex-[1_1_480px]">
            <style>{diceStyles}</style>
            <div
                className="flex w-full items-start justify-center gap-[17%] pt-2 pb-[4%] sm:pt-6"
                style={{ "--s": "min(140px, 25vw, 14svh)" } as React.CSSProperties}
            >
                {dice.map((die, index) => (
                    <div key={index} className={`relative ${die.offset}`}>
                        <span
                            aria-hidden="true"
                            style={{
                                animationDelay: `${die.delay}s, ${die.delay + 1.1 + die.phase}s`,
                            }}
                            className="dice-shadow absolute -bottom-[14%] left-[8%] h-[14%] w-[84%] rounded-[50%] bg-black/25 blur-md dark:bg-black/60"
                        />
                        <div
                            style={
                                {
                                    animationDelay: `${die.delay}s`,
                                    "--spin": die.spin,
                                } as React.CSSProperties
                            }
                            className="dice-drop"
                        >
                            <div
                                style={{ animationDelay: `${die.delay + 1.1 + die.phase}s` }}
                                className="dice-float"
                            >
                                <div className={rolling ? "dice-hop" : ""}>
                                    <Die
                                        value={values[index]}
                                        rolls={rolls}
                                        turns={die.turns}
                                        tilt={die.tilt}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex min-h-28 flex-col items-center gap-3 sm:min-h-36 sm:gap-4 text-center">
                <button
                    type="button"
                    onClick={roll}
                    disabled={rolling}
                    className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 font-mono text-sm tracking-wide text-paper uppercase shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5 hover:-rotate-2 active:translate-y-0.5 active:shadow-none disabled:cursor-wait"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-5 transition-transform duration-500 group-hover:rotate-180"
                    >
                        <rect
                            x="3"
                            y="3"
                            width="18"
                            height="18"
                            rx="5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        />
                        <circle cx="8.5" cy="8.5" r="1.6" fill="currentColor" />
                        <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                        <circle cx="15.5" cy="15.5" r="1.6" fill="currentColor" />
                    </svg>
                    {rolls === 0 ? "Roll the dice" : doubles ? "Doubles! Roll again" : "Roll again"}
                </button>
                <p
                    aria-live="polite"
                    className="max-w-[380px] font-serif text-xl leading-tight text-ink sm:text-[28px]"
                >
                    {rolls === 0 ? (
                        "Roll for a fun fact about me."
                    ) : rolling ? (
                        "Rolling…"
                    ) : doubles ? (
                        <>
                            Doubles! Lucky you.{" "}
                            <a
                                href="#contact"
                                className="text-accent italic underline decoration-1 underline-offset-4"
                            >
                                Let’s build something together.
                            </a>
                        </>
                    ) : (
                        funFacts[fact]
                    )}
                </p>
            </div>
        </div>
    );
}
