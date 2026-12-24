"use client";

import { type RefObject, useEffect, useState } from "react";

export function useStackProgress(ref: RefObject<HTMLElement | null>, count: number) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const list = ref.current;
            const last = list?.lastElementChild as HTMLElement | null;
            if (!list || !last) return;
            const rect = list.getBoundingClientRect();
            const top = parseFloat(getComputedStyle(last).top) || 0;
            const distance = rect.height - last.offsetHeight;
            const value = distance > 0 ? (top - rect.top) / distance : 0;
            setActive(Math.min(1, Math.max(0, value)) * (count - 1));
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
    }, [ref, count]);

    return active;
}
