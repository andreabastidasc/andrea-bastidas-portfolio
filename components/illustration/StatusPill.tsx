export function StatusPill() {
    return (
        <g className="animate-bob [transform-box:fill-box] origin-center motion-reduce:animate-none">
            <rect
                x="22"
                y="262"
                width="66"
                height="26"
                rx="13"
                className="fill-paper stroke-accent"
            />
            <text
                x="55"
                y="279"
                textAnchor="middle"
                stroke="none"
                className="fill-accent font-mono text-[11px]"
            >
                200 OK
            </text>
        </g>
    );
}
