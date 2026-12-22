import Image from "next/image";
import type { Screenshot as ScreenshotType } from "@/types/content";

export function Screenshot({ shot, className = "" }: { shot: ScreenshotType; className?: string }) {
    if (shot.src) {
        return (
            <div
                className={`relative min-h-[240px] overflow-hidden rounded-xl border border-line sm:min-h-[360px] ${className}`}
            >
                <Image
                    src={shot.src}
                    alt={shot.alt ?? shot.label}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover"
                />
            </div>
        );
    }

    return (
        <div
            className={`flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-muted bg-card p-6 text-center font-mono text-[13px] text-muted sm:min-h-[360px] ${className}`}
        >
            {shot.label}
        </div>
    );
}
