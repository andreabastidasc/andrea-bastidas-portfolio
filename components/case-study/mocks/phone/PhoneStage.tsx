import type { ReactNode } from "react";

type PhoneStageProps = {
    caption: string;
    children: ReactNode;
};

export function PhoneStage({ caption, children }: PhoneStageProps) {
    return (
        <figure className="m-0 flex min-w-0 flex-col gap-2.5">
            <div className="flex items-start justify-center gap-4 rounded-xl bg-card px-4 pt-8 pb-12 sm:gap-8 sm:px-8">
                {children}
            </div>
            <figcaption className="font-mono text-[11px] text-muted">{caption}</figcaption>
        </figure>
    );
}
