import { MockWindow } from "./MockWindow";

const sectors = [
    { name: "North 1", crop: "Almond", value: 77, safe: 85 },
    { name: "North 2", crop: "Citrus", value: 74, safe: 85 },
    { name: "North 3", crop: "Citrus", value: 87, safe: 85 },
    { name: "South 1", crop: "Almond", value: 82, safe: 80 },
    { name: "South 2", crop: "Almond", value: 78, safe: 85 },
    { name: "South 3", crop: "Grape", value: 83, safe: 80 },
];

const recommendations = [
    { sector: "North 1 · Almond", text: "Irrigate 7h 40m (10 mm) in the next 3 days" },
    { sector: "North 2 · Citrus", text: "Irrigate 15h 20m (20 mm) in the next 3 days" },
];

function Gauge({ value, safe }: { value: number; safe: number }) {
    const inside = value >= safe;
    const angle = Math.PI * (1 - safe / 100);
    const x1 = 60 + 42 * Math.cos(angle);
    const y1 = 60 - 42 * Math.sin(angle);
    const x2 = 60 + 56 * Math.cos(angle);
    const y2 = 60 - 56 * Math.sin(angle);

    return (
        <svg viewBox="0 0 120 68" aria-hidden="true" className="w-full max-w-[150px]">
            <path
                d="M 11 60 A 49 49 0 0 1 109 60"
                fill="none"
                strokeWidth={10}
                className="stroke-line"
                pathLength={100}
            />
            <path
                d="M 11 60 A 49 49 0 0 1 109 60"
                fill="none"
                strokeWidth={10}
                pathLength={100}
                strokeDasharray={`${value} 100`}
                className={inside ? "stroke-accent" : "stroke-alert"}
            />
            <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={2.5} className="stroke-ink" />
            <text
                x="60"
                y="56"
                textAnchor="middle"
                className={`font-sans text-[17px] font-semibold ${inside ? "fill-accent" : "fill-alert"}`}
            >
                {value}%
            </text>
        </svg>
    );
}

function FieldMap() {
    const plots = [
        { points: "40,30 120,18 132,70 52,82", alert: true },
        { points: "52,86 132,74 142,120 62,132", alert: true },
        { points: "62,136 142,124 150,160 70,172", alert: false },
        { points: "180,90 250,80 262,140 192,150", alert: true },
        { points: "192,154 262,144 270,190 200,200", alert: false },
    ];

    return (
        <svg
            viewBox="0 0 300 220"
            aria-hidden="true"
            className="h-full min-h-[180px] w-full rounded-lg bg-card"
            preserveAspectRatio="xMidYMid slice"
        >
            <defs>
                <pattern
                    id="rows"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(-8)"
                >
                    <line x1="0" y1="0" x2="0" y2="8" strokeWidth="1" className="stroke-line" />
                </pattern>
            </defs>
            <rect width="300" height="220" fill="url(#rows)" />
            <path
                d="M0 205 C 80 180, 160 215, 300 190"
                fill="none"
                strokeWidth="6"
                className="stroke-line"
            />
            {plots.map((plot) => (
                <polygon
                    key={plot.points}
                    points={plot.points}
                    strokeWidth="2.5"
                    className={
                        plot.alert ? "fill-alert/15 stroke-alert" : "fill-accent/15 stroke-accent"
                    }
                />
            ))}
        </svg>
    );
}

export function IrrigationDashboardMock() {
    return (
        <MockWindow title="Irrigation · sample farm">
            <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[3fr_2fr]">
                <div className="flex min-w-0 flex-col gap-4">
                    <p className="text-sm font-semibold">Useful water by sector</p>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
                        {sectors.map((sector) => (
                            <div
                                key={sector.name}
                                className="flex flex-col items-center text-center"
                            >
                                <Gauge value={sector.value} safe={sector.safe} />
                                <p className="text-[13px] font-medium">{sector.name}</p>
                                <p className="text-[11px] text-muted">{sector.crop}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-alert" /> Outside safe zone
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-accent" /> Inside safe zone
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="h-0.5 w-3 bg-ink" /> Safe zone limit
                        </span>
                    </div>
                </div>

                <div className="flex min-w-0 flex-col gap-4">
                    <FieldMap />
                    <div className="flex flex-col gap-2">
                        <p className="text-sm font-semibold">Recommendations</p>
                        {recommendations.map((item) => (
                            <div
                                key={item.sector}
                                className="border-b border-line pb-2 last:border-b-0"
                            >
                                <p className="text-[13px] font-medium text-accent">{item.sector}</p>
                                <p className="text-[13px] text-muted">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MockWindow>
    );
}
