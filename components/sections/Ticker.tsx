import { Fragment } from "react";
import { tickerWords } from "@/data/profile";
import { AsteriskIcon } from "../ui/icons";

export function Ticker() {
    const words = [...tickerWords, ...tickerWords];

    return (
        <div aria-hidden="true" className="overflow-hidden border-y border-line py-7 sm:py-10">
            <div className="flex w-max animate-ticker items-center gap-10 font-serif text-2xl leading-none whitespace-nowrap motion-reduce:animate-none sm:text-4xl">
                {words.map((word, index) => (
                    <Fragment key={`${word}-${index}`}>
                        <span>{word}</span>
                        <AsteriskIcon className="size-[0.75em] shrink-0 text-accent" />
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
