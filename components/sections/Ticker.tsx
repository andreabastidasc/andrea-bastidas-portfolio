import { Fragment } from "react";
import { tickerWords } from "@/data/profile";

export function Ticker() {
    const words = [...tickerWords, ...tickerWords];

    return (
        <div aria-hidden="true" className="overflow-hidden border-y border-line py-4">
            <div className="flex w-max animate-ticker gap-10 font-serif text-2xl leading-none whitespace-nowrap motion-reduce:animate-none sm:text-[30px]">
                {words.map((word, index) => (
                    <Fragment key={`${word}-${index}`}>
                        <span>{word}</span>
                        <span className="text-accent">✳</span>
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
