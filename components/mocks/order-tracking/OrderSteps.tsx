const steps = [
    { label: "Payment approved", done: true },
    { label: "Order prepared", done: true },
    { label: "On the way", done: true, active: true },
    { label: "Delivered", done: false },
];

export function OrderSteps() {
    return (
        <ol className="flex flex-col gap-3">
            {steps.map((step) => (
                <li key={step.label} className="flex items-center gap-3 text-[13px]">
                    <span
                        className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                            step.done ? "border-accent bg-accent" : "border-line"
                        }`}
                    >
                        {step.active && (
                            <span className="size-1.5 animate-ping rounded-full bg-paper motion-reduce:animate-none" />
                        )}
                    </span>
                    <span className={step.done ? "" : "text-muted"}>{step.label}</span>
                </li>
            ))}
        </ol>
    );
}
