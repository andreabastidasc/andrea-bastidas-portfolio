const pips: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
};

type FaceProps = {
    value: number;
    transform: string;
};

export function Face({ value, transform }: FaceProps) {
    return (
        <div className="die-face" style={{ transform }}>
            {Array.from({ length: 9 }, (_, cell) => (
                <span key={cell}>{pips[value].includes(cell) && <i className="die-pip" />}</span>
            ))}
        </div>
    );
}
