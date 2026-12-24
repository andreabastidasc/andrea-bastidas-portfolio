const days = [40, 65, 30, 80, 55, 70, 45];

export function WeeklyChart() {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex h-12 items-end gap-1">
                {days.map((height, index) => (
                    <span
                        key={index}
                        className="flex-1 rounded-sm bg-accent/70"
                        style={{ height: `${height}%` }}
                    />
                ))}
            </div>
            <p className="font-mono text-[7px] text-muted">Last 7 days</p>
        </div>
    );
}
