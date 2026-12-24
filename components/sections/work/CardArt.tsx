import type { CardInfo } from "@/types/content";
import { BrowserWindow } from "./BrowserWindow";

type Shot = { src: string; width: number; height: number };

const stacks: Record<CardInfo["art"], Shot[]> = {
    kilimo: [
        { src: "/work/kilimo/intake.webp", width: 2000, height: 1076 },
        { src: "/work/kilimo/mm.webp", width: 2000, height: 1076 },
        { src: "/work/kilimo/dashboard.webp", width: 2000, height: 1070 },
    ],
    oracle: [
        { src: "/work/oracle/imperial.webp", width: 1280, height: 720 },
        { src: "/work/oracle/sinsa.webp", width: 1280, height: 720 },
        { src: "/work/oracle/qualidoc.webp", width: 1280, height: 720 },
    ],
    bowery: [
        { src: "/work/bowery/esplendor.webp", width: 1280, height: 575 },
        { src: "/work/bowery/casaalmacen.webp", width: 1280, height: 720 },
        { src: "/work/bowery/keepsmiling.webp", width: 1280, height: 720 },
    ],
};

const layouts = [
    "top-[6%] left-[16%] rotate-[5deg] group-hover:translate-x-[10%] group-hover:-translate-y-[3%] group-hover:rotate-[9deg]",
    "top-[13%] left-[11%] rotate-[1.5deg] group-hover:translate-x-[4%] group-hover:rotate-[3deg]",
    "top-[20%] left-[6%] -rotate-2 group-hover:-translate-x-[3%] group-hover:translate-y-[2%] group-hover:-rotate-3",
];

export function CardArt({ art }: { art: CardInfo["art"] }) {
    const shots = stacks[art];
    const offset = layouts.length - shots.length;

    return (
        <>
            {shots.map((shot, index) => (
                <BrowserWindow
                    key={shot.src}
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    className={`w-[150%] sm:w-[110%] lg:w-[120%] ${layouts[index + offset]}`}
                />
            ))}
        </>
    );
}
