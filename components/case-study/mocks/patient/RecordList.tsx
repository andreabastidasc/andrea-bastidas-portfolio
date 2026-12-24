const records = [
    { name: "Panoramic X-ray", date: "Mar 12" },
    { name: "MRI scan", date: "Feb 28" },
    { name: "Treatment plan", date: "Feb 10" },
    { name: "Clinical history", date: "Jan 05" },
];

export function RecordList() {
    return (
        <div className="flex flex-col gap-1.5">
            {records.map((record) => (
                <div
                    key={record.name}
                    className="flex items-center gap-2 rounded-md border border-line p-1.5"
                >
                    <span className="size-5 shrink-0 rounded bg-accent/20" />
                    <div className="min-w-0">
                        <p className="truncate text-[9px] font-medium">{record.name}</p>
                        <p className="font-mono text-[7px] text-muted">{record.date}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
