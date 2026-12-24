"use client";

import { useEffect, useRef } from "react";

const steps = [
    { x: 30, y: 470, r: 20 },
    { x: 105, y: 420, r: 30 },
    { x: 95, y: 335, r: 15 },
    { x: 175, y: 290, r: 32 },
    { x: 165, y: 200, r: 18 },
    { x: 245, y: 160, r: 35 },
    { x: 240, y: 70, r: 22 },
    { x: 320, y: 30, r: 40 },
];

function Paw({ x, y, r }: (typeof steps)[number]) {
    return (
        <g transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse cx="0" cy="8" rx="13" ry="11" />
            <ellipse cx="-15" cy="-8" rx="5.5" ry="7" />
            <ellipse cx="-5" cy="-17" rx="5.5" ry="7.5" />
            <ellipse cx="7" cy="-17" rx="5.5" ry="7.5" />
            <ellipse cx="17" cy="-7" rx="5.5" ry="7" />
        </g>
    );
}

export function PawTrail({ className = "" }: { className?: string }) {
    const ref = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const svg = ref.current;
        if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const paws = [...svg.querySelectorAll("g")];
        const total = 5600;
        const animations = paws.map((paw, index) =>
            paw.animate(
                [
                    { opacity: 0, scale: 0.6 },
                    { opacity: 0, scale: 0.6, offset: index * 0.07 },
                    { opacity: 1, scale: 1.08, offset: index * 0.07 + 0.04 },
                    { opacity: 1, scale: 1, offset: index * 0.07 + 0.07 },
                    { opacity: 1, scale: 1, offset: 0.8 },
                    { opacity: 0, scale: 1 },
                ],
                { duration: total, iterations: Infinity, easing: "ease-out" },
            ),
        );
        return () => animations.forEach((animation) => animation.cancel());
    }, []);

    return (
        <svg
            ref={ref}
            viewBox="0 0 360 500"
            aria-hidden="true"
            className={`fill-current [&_g]:[transform-box:fill-box] [&_g]:[transform-origin:center] ${className}`}
        >
            {steps.map((step) => (
                <Paw key={`${step.x}-${step.y}`} {...step} />
            ))}
        </svg>
    );
}
