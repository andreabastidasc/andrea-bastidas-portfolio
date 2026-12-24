"use client";

import { type RefObject, useEffect, useState } from "react";

export function useScrollProgress(ref: RefObject<HTMLElement | null>, start = 0) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const element = ref.current;
            if (!element) return;
            const rect = element.getBoundingClientRect();
            const lead = window.innerHeight * start;
            const distance = rect.height - window.innerHeight + lead;
            const value = distance > 0 ? (lead - rect.top) / distance : 1;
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
    }, [ref, start]);

    return progress;
}
