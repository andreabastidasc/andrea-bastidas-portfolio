export function Sprout() {
    return (
        <g className="origin-[350px_150px] animate-sway [transform-box:view-box] motion-reduce:animate-none">
            <path d="M350 150 C 350 124, 344 104, 356 78" />
            <path
                d="M352 110 C 330 106, 318 92, 322 76 C 340 78, 352 92, 352 110 Z"
                className="fill-leaf"
            />
            <path
                d="M355 88 C 370 74, 388 72, 398 80 C 390 96, 372 99, 355 88 Z"
                className="fill-leaf"
            />
        </g>
    );
}
