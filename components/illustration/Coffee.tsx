export function Coffee() {
    return (
        <g>
            <g className="animate-steam [transform-box:fill-box] motion-reduce:animate-none">
                <text
                    x="430"
                    y="284"
                    stroke="none"
                    className="fill-accent font-serif text-[30px] italic"
                >
                    {"{"}
                </text>
            </g>
            <g className="animate-steam [transform-box:fill-box] [animation-delay:1.6s] motion-reduce:animate-none">
                <text
                    x="450"
                    y="272"
                    stroke="none"
                    className="fill-accent font-serif text-[30px] italic"
                >
                    {"}"}
                </text>
            </g>
            <path d="M480 312 C 500 312, 500 342, 480 342" strokeWidth={2} />
            <path
                d="M424 300 L 424 344 Q 424 356 436 356 L 468 356 Q 480 356 480 344 L 480 300 Z"
                className="fill-paper"
            />
            <line x1="424" y1="300" x2="480" y2="300" strokeWidth={2} />
            <line x1="424" y1="322" x2="480" y2="322" strokeWidth={2.2} className="stroke-accent" />
        </g>
    );
}
