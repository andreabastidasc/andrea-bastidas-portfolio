import type { ReactNode } from "react";

type SectionHeadingProps = {
    index: string;
    label: string;
    children: ReactNode;
};

export function SectionHeading({ index, label, children }: SectionHeadingProps) {
    return (
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="font-serif text-[clamp(34px,8vw,64px)] leading-none tracking-[-0.02em]">
                {children}
            </h2>
            <p className="font-mono text-xs text-muted uppercase sm:text-[13px]">
                ({index}) {label}
            </p>
        </div>
    );
}
