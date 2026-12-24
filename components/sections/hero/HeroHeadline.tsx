import { HoverLetters } from "./HoverLetters";

export function HeroHeadline() {
    return (
        <h1
            aria-label="Real products, real impact."
            className="font-serif text-[clamp(52px,8vw,128px)] leading-[1.02] tracking-[-0.035em]"
        >
            <span
                style={{ animationDelay: "1.5s" }}
                className="block animate-rise motion-reduce:animate-none"
            >
                <HoverLetters text="Real products," />
            </span>
            <span
                style={{ animationDelay: "1.65s" }}
                className="block animate-rise motion-reduce:animate-none"
            >
                <HoverLetters text="real " />
                <em className="text-accent">
                    <HoverLetters text="impact." />
                </em>
            </span>
        </h1>
    );
}
