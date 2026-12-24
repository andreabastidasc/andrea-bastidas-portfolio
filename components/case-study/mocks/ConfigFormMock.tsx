import { MockWindow } from "./MockWindow";

const config = `{
  "type": "form",
  "fields": [
    { "id": "sku", "type": "text" },
    { "id": "price", "type": "number" },
    { "id": "stock", "type": "number" },
    { "id": "visible", "type": "bool" }
  ]
}`;

const fields = [
    { label: "SKU", value: "TL-2041" },
    { label: "Price", value: "24.90" },
    { label: "Stock", value: "128" },
];

export function ConfigFormMock() {
    return (
        <MockWindow title="Back office · sample store">
            <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
                <pre className="min-w-0 overflow-x-auto rounded-lg bg-ink p-3 font-mono text-[10px] leading-relaxed text-paper sm:text-[11px]">
                    {config}
                </pre>
                <span aria-hidden="true" className="text-center text-xl text-accent md:rotate-0">
                    <span className="hidden md:inline">→</span>
                    <span className="md:hidden">↓</span>
                </span>
                <div
                    aria-hidden="true"
                    className="flex min-w-0 flex-col gap-3 rounded-lg border border-line p-4"
                >
                    <p className="text-sm font-semibold">Edit product</p>
                    {fields.map((field) => (
                        <div key={field.label} className="flex flex-col gap-1">
                            <span className="font-mono text-[10px] text-muted uppercase">
                                {field.label}
                            </span>
                            <span className="rounded-md border border-line bg-paper px-2.5 py-1.5 text-[13px]">
                                {field.value}
                            </span>
                        </div>
                    ))}
                    <div className="flex items-center justify-between text-[13px]">
                        <span className="font-mono text-[10px] text-muted uppercase">Visible</span>
                        <span className="flex h-5 w-9 items-center rounded-full bg-accent p-0.5">
                            <span className="ml-auto size-4 rounded-full bg-paper" />
                        </span>
                    </div>
                </div>
            </div>
        </MockWindow>
    );
}
