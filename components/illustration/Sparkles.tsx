export function Sparkles() {
    return (
        <g stroke="none">
            <path
                className="animate-twinkle [transform-box:fill-box] origin-center fill-accent motion-reduce:animate-none"
                d="M418 100 Q 418 110 428 110 Q 418 110 418 120 Q 418 110 408 110 Q 418 110 418 100 Z"
            />
            <path
                className="animate-twinkle [transform-box:fill-box] origin-center fill-ink [animation-delay:0.9s] motion-reduce:animate-none"
                d="M58 196 Q 58 203 65 203 Q 58 203 58 210 Q 58 203 51 203 Q 58 203 58 196 Z"
            />
            <path
                className="animate-twinkle [transform-box:fill-box] origin-center fill-ink [animation-delay:1.7s] motion-reduce:animate-none"
                d="M494 186 Q 494 192 500 192 Q 494 192 494 198 Q 494 192 488 192 Q 494 192 494 186 Z"
            />
        </g>
    );
}
