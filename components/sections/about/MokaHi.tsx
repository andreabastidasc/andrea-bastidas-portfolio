"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const margin = 12;

export function MokaHi() {
    const [open, setOpen] = useState(false);
    const [left, setLeft] = useState<number | null>(null);
    const wrapper = useRef<HTMLSpanElement>(null);
    const popup = useRef<HTMLSpanElement>(null);

    function place() {
        const anchor = wrapper.current?.getBoundingClientRect();
        const width = popup.current?.offsetWidth ?? 0;
        if (!anchor) return;
        const center = anchor.left + anchor.width / 2;
        const target = Math.min(
            Math.max(center - width / 2, margin),
            window.innerWidth - width - margin,
        );
        setLeft(target - anchor.left);
    }

    return (
        <span ref={wrapper} onPointerEnter={place} className="group relative inline-block">
            <button
                type="button"
                aria-expanded={open}
                onFocus={place}
                onClick={() => {
                    place();
                    setOpen((value) => !value);
                }}
                onMouseLeave={() => setOpen(false)}
                className="cursor-pointer font-semibold text-accent italic underline decoration-dotted decoration-2 underline-offset-4"
            >
                Moka
            </button>
            <span
                ref={popup}
                aria-hidden="true"
                data-open={open}
                style={{ left: left ?? undefined }}
                className="pointer-events-none absolute bottom-[calc(100%+6px)] left-0 z-10 flex w-[120px] origin-bottom translate-y-4 scale-50 flex-col items-center opacity-0 transition-[opacity,translate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 data-[open=true]:translate-y-0 data-[open=true]:scale-100 data-[open=true]:opacity-100 motion-reduce:transition-none sm:w-[150px]"
            >
                <span className="mb-1 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em] text-paper uppercase">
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
