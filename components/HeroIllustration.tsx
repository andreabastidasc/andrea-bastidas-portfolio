import {
    AgentNetwork,
    Coffee,
    Desk,
    Die,
    Laptop,
    Meeple,
    Sparkles,
    Sprout,
    StatusPill,
} from "./illustration";

export function HeroIllustration() {
    return (
        <figure className="m-0 flex w-full max-w-[560px] min-w-0 flex-col gap-3 lg:flex-[1_1_440px]">
            <svg
                viewBox="0 0 520 400"
                role="img"
                aria-label="Line illustration: a laptop with code and a blinking cursor, a sprout growing from the screen, a coffee mug with steam shaped like curly braces, a board-game meeple and a rolling die, and a small network of agent nodes."
                className="block h-auto w-full"
            >
                <g
                    fill="none"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-ink"
                >
                    <AgentNetwork />
                    <Laptop />
                    <Sprout />
                    <Coffee />
                    <Die />
                    <Meeple />
                    <Desk />
                    <StatusPill />
                    <Sparkles />
                </g>
            </svg>
        </figure>
    );
}
