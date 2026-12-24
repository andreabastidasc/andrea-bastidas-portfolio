"use client";

import { type ReactNode, useEffect, useRef } from "react";

const tones = {
    lime: "[--ink:#121712] [--muted:#3d4a2c] [--accent:#0f6e49] [--line:rgba(18,23,18,0.16)] [--card:rgba(255,255,255,0.3)] bg-[var(--lime)]",
    ink: "[--ink:#eef4ef] [--muted:#9aa69f] [--accent:#4fe3a1] [--line:rgba(238,244,239,0.12)] [--card:rgba(238,244,239,0.04)] bg-[#121712] dark:bg-[#1a241e]",
    cream: "[--ink:#121712] [--muted:#5b5a4c] [--accent:#0f6e49] [--line:rgba(18,23,18,0.14)] [--card:rgba(255,255,255,0.4)] bg-[#f8f4e8] dark:bg-[#efe9d8]",
    orange: "[--ink:#121712] [--muted:#4a2616] [--accent:#fff4ea] [--line:rgba(18,23,18,0.18)] [--card:rgba(255,255,255,0.2)] bg-[var(--orange)]",
};

type ColorSectionProps = {
    id?: string;
    tone: keyof typeof tones;
    shape?: "card" | "circle";
    className?: string;
    children: ReactNode;
};

export function ColorSection({
    id,
    tone,
    shape = "card",
    className = "",
    children,
}: ColorSectionProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let frame = 0;

        const update = () => {
            frame = 0;
            const { top, bottom } = element.getBoundingClientRect();
            const entering =
                (innerHeight - top) / (innerHeight * (shape === "circle" ? 0.85 : 0.55));
            const raw = bottom <= innerHeight ? 1 : Math.min(1, Math.max(0, entering));
            const progress = 1 - (1 - raw) ** 3;
            const rest = 1 - progress;
            if (rest < 0.015) {
                element.style.clipPath = "none";
            } else if (shape === "circle") {
                element.style.clipPath = `circle(${6 + progress * 110}% at 50% 20%)`;
            } else {
                element.style.clipPath = `inset(0 ${rest * 7}% 0 ${rest * 7}% round ${rest * 64}px)`;
            }
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        addEventListener("scroll", onScroll, { passive: true });
        addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            removeEventListener("scroll", onScroll);
            removeEventListener("resize", onScroll);
        };
    }, [shape]);

    return (
        <section ref={ref} id={id} className={`scroll-mt-6 text-ink ${tones[tone]} ${className}`}>
            {children}
        </section>
    );
}
