import type { ReactNode } from "react";

type MockWindowProps = {
    title: string;
    children: ReactNode;
};

export function MockWindow({ title, children }: MockWindowProps) {
    return (
        <figure className="m-0 flex min-w-0 flex-col gap-2.5">
            <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-paper shadow-[0_1px_0_var(--line),0_24px_48px_-32px_rgba(0,0,0,0.35)]">
                <div className="flex items-center gap-3 border-b border-line bg-card px-3 py-2.5 sm:px-4">
                    <span aria-hidden="true" className="flex gap-1.5">
                        <span className="size-2.5 rounded-full bg-line" />
                        <span className="size-2.5 rounded-full bg-line" />
                        <span className="size-2.5 rounded-full bg-line" />
                    </span>
                    <span className="truncate font-mono text-[11px] text-muted">{title}</span>
                </div>
                <div className="min-w-0">{children}</div>
            </div>
            <figcaption className="font-mono text-[11px] text-muted">
                Recreated with sample data. Client information is private.
            </figcaption>
        </figure>
    );
}
