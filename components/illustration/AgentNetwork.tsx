export function AgentNetwork() {
    return (
        <g>
            <line
                className="animate-dash stroke-muted [stroke-dasharray:4_6] motion-reduce:animate-none"
                x1="70"
                y1="90"
                x2="130"
                y2="58"
            />
            <line
                className="animate-dash stroke-muted [stroke-dasharray:4_6] motion-reduce:animate-none"
                x1="130"
                y1="58"
                x2="152"
                y2="116"
            />
            <line
                className="animate-dash stroke-muted [stroke-dasharray:4_6] motion-reduce:animate-none"
                x1="70"
                y1="90"
                x2="152"
                y2="116"
            />
            <line
                className="animate-dash stroke-accent [stroke-dasharray:4_6] motion-reduce:animate-none"
                x1="152"
                y1="116"
                x2="168"
                y2="150"
            />
            <circle cx="70" cy="90" r="8" className="fill-paper" />
            <circle cx="130" cy="58" r="6" className="fill-paper" />
            <circle cx="152" cy="116" r="7" className="fill-accent stroke-accent" />
        </g>
    );
}
