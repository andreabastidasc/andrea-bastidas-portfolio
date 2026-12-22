export function Die() {
    const pips = [
        [-7, -7],
        [7, -7],
        [0, 0],
        [-7, 7],
        [7, 7],
    ];

    return (
        <g className="animate-roll [transform-box:fill-box] origin-center motion-reduce:animate-none">
            <g transform="translate(456 148) rotate(14)">
                <rect x="-15" y="-15" width="30" height="30" rx="6" className="fill-paper" />
                <g stroke="none" className="fill-ink">
                    {pips.map(([cx, cy]) => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.6" />
                    ))}
                </g>
            </g>
        </g>
    );
}
