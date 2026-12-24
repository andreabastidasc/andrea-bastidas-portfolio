import { Face } from "./Face";

const half = "calc(var(--s) / 2)";
const core = "calc(var(--s) * 0.47)";

const faces = [
    { value: 1, transform: `translateZ(${half})` },
    { value: 6, transform: `rotateY(180deg) translateZ(${half})` },
    { value: 3, transform: `rotateY(90deg) translateZ(${half})` },
    { value: 4, transform: `rotateY(-90deg) translateZ(${half})` },
    { value: 2, transform: `rotateX(90deg) translateZ(${half})` },
    { value: 5, transform: `rotateX(-90deg) translateZ(${half})` },
];

const cores = [
    "translateZ",
    "rotateY(180deg) translateZ",
    "rotateY(90deg) translateZ",
    "rotateY(-90deg) translateZ",
    "rotateX(90deg) translateZ",
    "rotateX(-90deg) translateZ",
].map((rotation) => `${rotation}(${core})`);

const toFront: Record<number, [number, number]> = {
    1: [0, 0],
    2: [-90, 0],
    3: [0, -90],
    4: [0, 90],
    5: [90, 0],
    6: [0, 180],
};

type DieProps = {
    value: number;
    rolls: number;
    turns: [number, number];
    tilt: string;
};

export function Die({ value, rolls, turns, tilt }: DieProps) {
    const [x, y] = toFront[value];
    const rotateX = rolls * 360 * turns[0] + x;
    const rotateY = rolls * 360 * turns[1] + y;

    return (
        <div className="die-view">
            <div className="die-tilt" style={{ transform: tilt }}>
                <div
                    className="die-cube"
                    style={{ transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` }}
                >
                    {cores.map((transform) => (
                        <span key={transform} className="die-core" style={{ transform }} />
                    ))}
                    {faces.map((face) => (
                        <Face key={face.value} {...face} />
                    ))}
                </div>
            </div>
        </div>
    );
}
