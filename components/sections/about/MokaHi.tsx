"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

const margin = 12;

export function MokaHi() {
    const wrapper = useRef<HTMLSpanElement>(null);
    const popup = useRef<HTMLSpanElement>(null);
    const [left, setLeft] = useState<number | null>(null);
    const inView = useInView(wrapper, "-30% 0px -15% 0px");
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!inView) return;
        const show = requestAnimationFrame(() => setVisible(true));
        const hide = setTimeout(() => setVisible(false), 1800);
        return () => {
            cancelAnimationFrame(show);
            clearTimeout(hide);
            setVisible(false);
        };
    }, [inView]);

    const [hovered, setHovered] = useState(false);
    const [tapped, setTapped] = useState(false);
    const open = visible || hovered || tapped;

    useEffect(() => {
        if (!tapped) return;
        const close = (event: PointerEvent) => {
            if (!wrapper.current?.contains(event.target as Node)) setTapped(false);
        };
        document.addEventListener("pointerdown", close);
        return () => document.removeEventListener("pointerdown", close);
    }, [tapped]);

    useLayoutEffect(() => {
        if (!open) return;
        const anchor = wrapper.current?.getBoundingClientRect();
        const width = popup.current?.offsetWidth ?? 0;
        if (!anchor) return;
        const center = anchor.left + anchor.width / 2;
        const target = Math.min(Math.max(center - width / 2, margin), innerWidth - width - margin);
        setLeft(target - anchor.left);
    }, [open]);

    return (
        <span
            ref={wrapper}
            onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            className="relative inline-block"
        >
            <button
                type="button"
                aria-label="Say hi to Moka"
                onClick={() => setTapped((value) => !value)}
                aria-expanded={tapped}
                className="cursor-pointer font-semibold text-accent italic"
            >
                Moka
            </button>
            <span
                ref={popup}
                aria-hidden="true"
                data-open={open}
                style={{ left: left ?? undefined }}
                className="pointer-events-none absolute bottom-[calc(100%+6px)] left-0 z-10 flex w-[120px] origin-bottom translate-y-4 scale-50 flex-col items-center opacity-0 transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-[open=true]:translate-y-0 data-[open=true]:scale-100 data-[open=true]:opacity-100 motion-reduce:transition-none sm:w-[150px]"
            >
                <span className="mb-1 rounded-full bg-[#121712] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-[#f5f7f2] uppercase">
                    Woof!
                </span>
                <Image
                    src="/about/moka-sitting.webp"
                    alt=""
                    width={450}
                    height={700}
                    className="h-auto w-full animate-bob drop-shadow-[0_18px_18px_rgba(0,0,0,0.25)] motion-reduce:animate-none"
                />
            </span>
        </span>
    );
}
