"use client";

import { type RefObject, useEffect, useState } from "react";

export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const element = ref.current;
            if (!element) return;
            const rect = element.getBoundingClientRect();
            const distance = rect.height - window.innerHeight;
            const value = distance > 0 ? -rect.top / distance : 1;
            setProgress(Math.min(1, Math.max(0, value)));
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [ref]);

    return progress;
}
