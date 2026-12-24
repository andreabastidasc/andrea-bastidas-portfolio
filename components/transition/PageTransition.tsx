"use client";

import { usePathname, useRouter } from "next/navigation";
import {
    createContext,
    type ReactNode,
    useCallback,
    useContext,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";

type From = { kind: "circle"; x: number; y: number } | { kind: "rect"; rect: DOMRect };
type Phase = "idle" | "opening" | "closing";
type Transition = { phase: Phase; color: string; from: From };
type Go = (href: string, color: string, from: From) => boolean;

const TransitionContext = createContext<Go>(() => false);

export function usePageTransition() {
    return useContext(TransitionContext);
}

function fromStyle(from: From): React.CSSProperties {
    if (from.kind === "circle")
        return { "--x": `${from.x}px`, "--y": `${from.y}px` } as React.CSSProperties;
    const { rect } = from;
    return {
        "--t": `${rect.top}px`,
        "--r": `${innerWidth - rect.right}px`,
        "--b": `${innerHeight - rect.bottom}px`,
        "--l": `${rect.left}px`,
    } as React.CSSProperties;
}

export function PageTransition({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [transition, setTransition] = useState<Transition | null>(null);
    const target = useRef<string | null>(null);

    const go = useCallback<Go>(
        (href, color, from) => {
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
            target.current = href;
            setTransition({ phase: "opening", color, from });
            router.prefetch(href);
            setTimeout(() => router.push(href), 750);
            return true;
        },
        [router],
    );

    useEffect(() => {
        if (!target.current || pathname !== target.current) return;
        target.current = null;
        let frame = 0;
        const timer = setTimeout(() => {
            frame = requestAnimationFrame(() => {
                frame = requestAnimationFrame(() =>
                    setTransition((current) => current && { ...current, phase: "closing" }),
                );
            });
        }, 150);
        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(frame);
        };
    }, [pathname]);

    const done = useCallback(() => setTransition(null), []);

    return (
        <TransitionContext.Provider value={go}>
            {children}
            {transition && <Overlay transition={transition} onDone={done} />}
        </TransitionContext.Provider>
    );
}

function Overlay({ transition, onDone }: { transition: Transition; onDone: () => void }) {
    const { phase, color, from } = transition;
    const circle = useRef<HTMLSpanElement>(null);
    const isRect = phase === "opening" && from.kind === "rect";

    useLayoutEffect(() => {
        const element = circle.current;
        if (!element) return;
        const keyframes =
            phase === "opening"
                ? [{ transform: "scale(0)" }, { transform: "scale(1)" }]
                : [{ transform: "scale(1)" }, { transform: "scale(0)" }];
        const animation = element.animate(keyframes, {
            duration: phase === "opening" ? 800 : 1000,
            easing:
                phase === "opening" ? "cubic-bezier(0.7,0,0.3,1)" : "cubic-bezier(0.65,0,0.35,1)",
            fill: "forwards",
        });
        if (phase !== "closing") return () => animation.cancel();
        animation.onfinish = onDone;
        const fallback = setTimeout(onDone, 2500);
        return () => {
            animation.cancel();
            clearTimeout(fallback);
        };
    }, [phase, onDone]);

    if (isRect) {
        return (
            <span
                aria-hidden="true"
                style={{ background: color, ...fromStyle(from) }}
                className="pointer-events-none fixed inset-0 z-[100] animate-[card-open_0.75s_cubic-bezier(0.7,0,0.3,1)_forwards]"
            />
        );
    }

    const x = phase === "opening" && from.kind === "circle" ? from.x : innerWidth / 2;
    const y = phase === "opening" && from.kind === "circle" ? from.y : innerHeight / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 2;

    return (
        <span
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
            <span
                ref={circle}
                style={{
                    background: color,
                    left: x - radius,
                    top: y - radius,
                    width: radius * 2,
                    height: radius * 2,
                }}
                className="absolute rounded-full will-change-transform"
            />
        </span>
    );
}
