import type { ReactNode } from "react";

type BlockProps = {
    title: ReactNode;
    children: ReactNode;
};

export function Block({ title, children }: BlockProps) {
    return (
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <h2 className="font-serif text-[32px] leading-[1.05] sm:text-[40px]">{title}</h2>
            <div className="min-w-0">{children}</div>
        </div>
    );
}
