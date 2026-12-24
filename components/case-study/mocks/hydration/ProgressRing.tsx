type ProgressRingProps = {
    value: string;
    goal: string;
    percent: number;
};

export function ProgressRing({ value, goal, percent }: ProgressRingProps) {
    return (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="w-[70%]">
            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="9" className="stroke-line" />
            <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${percent} 100`}
                transform="rotate(-90 50 50)"
                className="stroke-accent"
            />
            <text x="50" y="50" textAnchor="middle" className="fill-ink font-serif text-[18px]">
                {value}
            </text>
            <text x="50" y="64" textAnchor="middle" className="fill-muted font-mono text-[7px]">
                of {goal} goal
            </text>
        </svg>
    );
}
