"use client";

import { useEffect, useRef } from "react";
import { stickers } from "@/data/stickers";
import { useInView } from "@/hooks/useInView";
import { StickerArt } from "./StickerArt";

type Body = {
    x: number;
    y: number;
    homeX: number;
    homeY: number;
    vx: number;
    vy: number;
    rotation: number;
    spin: number;
    size: number;
    dragging: boolean;
    offsetX: number;
    offsetY: number;
};

const seeded = (seed: number) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

export function StickerBoard() {
    const board = useRef<HTMLDivElement>(null);
    const nodes = useRef<(HTMLDivElement | null)[]>([]);
    const bodies = useRef<Body[]>([]);
    const layer = useRef(1);
    const labelTimers = useRef<number[]>([]);
    const inView = useInView(board, "0px 0px -15% 0px");

    useEffect(() => {
        const area = board.current;
        if (!area) return;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

        let laidOutWidth = 0;
        const layout = () => {
            const width = area.clientWidth;
            if (width === laidOutWidth) return;
            laidOutWidth = width;
            const height = area.clientHeight;
            const scale = width < 640 ? 0.62 : width < 1024 ? 0.82 : 1;
            const random = seeded(7);
            const placed: { x: number; y: number; r: number }[] = [];
            bodies.current = stickers.map((sticker, index) => {
                const size = sticker.size * scale;
                let best = { x: 0, y: 0, score: -Infinity };
                for (let attempt = 0; attempt < 6; attempt++) {
                    const x = 4 + random() * (width - size - 8);
                    const y = 4 + random() * (height - size - 36);
                    const score = Math.min(
                        Infinity,
                        ...placed.map(
                            (other) =>
                                Math.hypot(other.x - x - size / 2, other.y - y - size / 2) -
                                other.r -
                                size / 2,
                        ),
                    );
                    if (score > best.score) best = { x, y, score };
                }
                const { x, y } = best;
                placed.push({ x: x + size / 2, y: y + size / 2, r: size / 2 });
                const rotation = (random() - 0.5) * 56;
                const previous = bodies.current[index];
                return {
                    x: previous?.dragging ? previous.x : x,
                    y: previous?.dragging ? previous.y : y,
                    homeX: x,
                    homeY: y,
                    vx: 0,
                    vy: 0,
                    rotation,
                    spin: 0,
                    size,
                    dragging: false,
                    offsetX: 0,
                    offsetY: 0,
                };
            });
            nodes.current.forEach((node, index) => {
                if (node) node.style.width = node.style.height = `${bodies.current[index].size}px`;
            });
        };

        let frame = 0;
        const tick = () => {
            bodies.current.forEach((body, index) => {
                if (!body.dragging) {
                    const pull = reduce ? 1 : 0.16;
                    const damp = reduce ? 0 : 0.72;
                    body.vx = (body.vx + (body.homeX - body.x) * pull) * damp;
                    body.vy = (body.vy + (body.homeY - body.y) * pull) * damp;
                    body.x += body.vx;
                    body.y += body.vy;
                    const target = Math.max(-30, Math.min(30, body.rotation));
                    body.spin = (body.spin + (target - body.rotation) * 0.1) * 0.8;
                    body.rotation += body.spin;
                }
                const node = nodes.current[index];
                if (node) {
                    node.style.transform = `translate(${body.x}px, ${body.y}px) rotate(${body.rotation}deg) scale(${body.dragging ? 1.1 : 1})`;
                }
            });
            frame = requestAnimationFrame(tick);
        };

        layout();
        tick();
        addEventListener("resize", layout);
        return () => {
            cancelAnimationFrame(frame);
            removeEventListener("resize", layout);
        };
    }, []);

    function grab(index: number, event: React.PointerEvent<HTMLDivElement>) {
        const body = bodies.current[index];
        if (!body) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        body.dragging = true;
        body.offsetX = event.clientX - body.x;
        body.offsetY = event.clientY - body.y;
        const node = event.currentTarget;
        node.style.zIndex = String(++layer.current);
        clearTimeout(labelTimers.current[index]);
        nodes.current.forEach((other) => other?.removeAttribute("data-active"));
        node.setAttribute("data-active", "");
    }

    function move(index: number, event: React.PointerEvent<HTMLDivElement>) {
        const body = bodies.current[index];
        if (!body?.dragging) return;
        const x = event.clientX - body.offsetX;
        const y = event.clientY - body.offsetY;
        body.vx = x - body.x;
        body.vy = y - body.y;
        body.rotation += body.vx * 0.15;
        body.x = x;
        body.y = y;
    }

    function drop(index: number) {
        const body = bodies.current[index];
        const area = board.current;
        if (!body?.dragging || !area) return;
        body.dragging = false;
        labelTimers.current[index] = window.setTimeout(
            () => nodes.current[index]?.removeAttribute("data-active"),
            1400,
        );
        body.homeX = Math.max(4, Math.min(area.clientWidth - body.size - 4, body.x));
        body.homeY = Math.max(4, Math.min(area.clientHeight - body.size - 4, body.y));
        body.spin += Math.max(-14, Math.min(14, body.vx * 0.6));
    }

    return (
        <div
            ref={board}
            className="relative min-h-[680px] flex-1 overflow-hidden select-none sm:min-h-[520px]"
        >
            {stickers.map((sticker, index) => (
                <div
                    key={sticker.name}
                    ref={(node) => {
                        nodes.current[index] = node;
                    }}
                    onPointerDown={(event) => grab(index, event)}
                    onPointerMove={(event) => move(index, event)}
                    onPointerUp={() => drop(index)}
                    onPointerCancel={() => drop(index)}
                    className="group absolute top-0 left-0 cursor-grab touch-none active:cursor-grabbing"
                >
                    <div
                        style={{ transitionDelay: inView ? `${index * 70}ms` : "0ms" }}
                        className={`size-full transition-[opacity,scale,rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-[0_3px_0_rgba(0,0,0,0.12)] motion-reduce:transition-none ${
                            inView
                                ? "scale-100 rotate-0 opacity-100"
                                : "scale-150 rotate-12 opacity-0"
                        }`}
                    >
                        <StickerArt sticker={sticker} />
                    </div>
                    <span className="pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full bg-[#121712] px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-[#f5f7f2] opacity-0 transition-opacity group-hover:opacity-100 group-data-active:opacity-100">
                        {sticker.name}
                    </span>
                </div>
            ))}
            <p className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[11px] tracking-[0.08em] text-[#121712]/45 uppercase">
                Drag the stickers
            </p>
        </div>
    );
}
