"use client";

import { useEffect, useRef, useState } from "react";

const randomFace = () => Math.floor(Math.random() * 6) + 1;

export function useDiceRoll(initial: [number, number], factCount: number) {
    const [values, setValues] = useState(initial);
    const [rolling, setRolling] = useState(false);
    const [rolls, setRolls] = useState(0);
    const [fact, setFact] = useState(-1);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    function roll() {
        if (rolling) return;
        let next = Math.floor(Math.random() * factCount);
        if (next === fact) next = (next + 1) % factCount;
        setValues([randomFace(), randomFace()]);
        setRolls((count) => count + 1);
        setRolling(true);
        timer.current = window.setTimeout(() => {
            setFact(next);
            setRolling(false);
        }, 1150);
    }

    const doubles = rolls > 0 && !rolling && values[0] === values[1];
    return { values, rolling, rolls, fact, doubles, roll };
}
