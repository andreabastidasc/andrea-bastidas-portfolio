import type { Sticker, StickerShape } from "@/data/stickers";

const outlines: Record<StickerShape, string> = {
    circle: "M50 2 A48 48 0 1 1 49.9 2Z",
    blob: "M50 4 C78 2 98 22 96 52 C94 80 74 98 48 96 C20 94 2 74 4 46 C6 20 24 6 50 4Z",
    oval: "M50 12 C78 12 98 28 98 50 C98 72 78 88 50 88 C22 88 2 72 2 50 C2 28 22 12 50 12Z",
    lemon: "M6 50 C6 26 28 10 52 10 C70 10 86 20 94 34 L99 32 L96 44 C98 48 98 54 96 58 L99 66 L93 66 C84 82 68 90 50 90 C26 90 6 74 6 50Z",
};

const rings: Record<StickerShape, string> = {
    circle: "M50 10 A40 40 0 1 1 49.9 10Z",
    blob: "M50 12 C73 11 89 27 88 52 C86 75 71 89 49 88 C25 87 11 71 12 47 C13 25 28 13 50 12Z",
    oval: "M50 19 C73 19 90 32 90 50 C90 68 73 81 50 81 C27 81 10 68 10 50 C10 32 27 19 50 19Z",
    lemon: "M14 50 C14 31 31 18 52 18 C74 18 90 32 90 50 C90 68 74 82 52 82 C31 82 14 69 14 50Z",
};

export function StickerArt({ sticker }: { sticker: Sticker }) {
    const { shape, fill, ring, ink, icon, box } = sticker;

    return (
        <svg viewBox="0 0 100 100" aria-hidden="true" className="block size-full overflow-visible">
            <path
                d={outlines[shape]}
                fill={fill}
                stroke="#ffffff"
                strokeWidth="4.5"
                strokeLinejoin="round"
            />
            <path
                d={rings[shape]}
                fill="none"
                stroke={ring}
                strokeWidth="2.2"
                strokeDasharray={shape === "blob" ? "4 3" : undefined}
            />
            <g transform={`translate(31 31) scale(${38 / box})`} fill={ink}>
                <path d={icon} />
            </g>
        </svg>
    );
}
