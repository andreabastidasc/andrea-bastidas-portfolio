export function Laptop() {
    return (
        <g>
            <rect x="110" y="150" width="280" height="180" rx="10" className="fill-paper" />
            <rect x="124" y="164" width="252" height="152" rx="4" />
            <rect x="88" y="330" width="324" height="12" rx="6" className="fill-paper" />
            <line x1="222" y1="336" x2="278" y2="336" className="stroke-muted" />
            <g strokeWidth={6}>
                <line x1="146" y1="188" x2="196" y2="188" className="stroke-accent" />
                <line x1="210" y1="188" x2="290" y2="188" opacity={0.28} />
                <line x1="160" y1="210" x2="200" y2="210" opacity={0.28} />
                <line x1="214" y1="210" x2="300" y2="210" />
                <line x1="174" y1="232" x2="262" y2="232" opacity={0.28} />
                <line
                    x1="174"
                    y1="254"
                    x2="214"
                    y2="254"
                    className="stroke-accent"
                    opacity={0.55}
                />
                <line x1="228" y1="254" x2="340" y2="254" opacity={0.28} />
                <line x1="160" y1="276" x2="246" y2="276" opacity={0.28} />
            </g>
            <path d="M144 292 L150 298 L144 304" />
            <rect
                className="animate-blink fill-accent motion-reduce:animate-none"
                x="158"
                y="291"
                width="9"
                height="14"
                stroke="none"
            />
        </g>
    );
}
