"use client";

import { type RefObject, useEffect, useState } from "react";

export function useInView(ref: RefObject<Element | null>, margin = "0px 0px -4% 0px") {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting);
            },
            { rootMargin: margin },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [ref, margin]);

    return inView;
}
