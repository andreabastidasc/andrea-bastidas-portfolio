import { MockWindow } from "./MockWindow";

const files = [
    { name: "notes_2025.jpg", type: "Handwritten note" },
    { name: "flow_meter.pdf", type: "PDF" },
    { name: "irrigation_log.xlsx", type: "Spreadsheet" },
];

const fields = [
    { label: "Plot", value: "P-01" },
    { label: "Crop", value: "Citrus" },
    { label: "Year", value: "2025" },
    { label: "Flow (m³/h)", value: "734.25" },
    { label: "Irrigations / month", value: "2" },
];

const json = `{
  "plot": "P-01",
  "crop": "citrus",
  "year": 2025,
  "flow_m3h": 734.25,
  "irrigations": 2
}`;

export function IntakeDemo() {
    return (
        <MockWindow title="Intake · sample farm">
            <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[11px] text-muted uppercase">Uploaded files</p>
                    {files.map((file, index) => (
                        <div
                            key={file.name}
                            className="flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-3 py-2"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-[13px]">{file.name}</p>
                                <p className="font-mono text-[10px] text-muted">{file.type}</p>
                            </div>
                            <span
                                style={{ animationDelay: `${index * 0.3}s` }}
                                className="shrink-0 animate-intake rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-paper motion-reduce:animate-none"
                            >
                                Read
                            </span>
                        </div>
                    ))}
                </div>

                <div className="flex min-w-0 flex-col items-center gap-3">
                    <div className="relative flex size-14 items-center justify-center">
                        <span className="absolute inset-0 animate-ping rounded-full bg-accent/25 motion-reduce:animate-none" />
                        <span className="relative flex size-12 items-center justify-center rounded-full bg-accent font-mono text-xs text-paper">
                            AI
                        </span>
                    </div>
                    <pre className="w-full max-w-[220px] overflow-hidden rounded-lg bg-ink p-3 font-mono text-[10px] leading-relaxed text-paper sm:text-[11px]">
                        {json}
                    </pre>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[11px] text-muted uppercase">
                        Form, filled by the agent
                    </p>
                    {fields.map((field, index) => (
                        <div
                            key={field.label}
                            className="flex items-center justify-between gap-3 border-b border-line py-1.5 text-[13px]"
                        >
                            <span className="text-muted">{field.label}</span>
                            <span
                                style={{ animationDelay: `${1.2 + index * 0.25}s` }}
                                className="animate-intake font-medium motion-reduce:animate-none"
                            >
                                {field.value}
                            </span>
                        </div>
                    ))}
                    <p
                        style={{ animationDelay: "2.6s" }}
                        className="mt-1 animate-intake rounded-lg bg-card px-3 py-2 text-[12px] text-muted motion-reduce:animate-none"
                    >
                        Criteria: area updated to 3.75 ha, as per contract.
                    </p>
                </div>
            </div>
        </MockWindow>
    );
}
