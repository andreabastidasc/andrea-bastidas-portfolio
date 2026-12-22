import { Bike } from "./Bike";

const route = "M 40 170 C 90 170, 90 110, 140 110 S 200 60, 250 50";

export function DeliveryMap() {
    return (
        <svg
            viewBox="0 0 290 210"
            aria-hidden="true"
            className="h-auto min-h-[180px] w-full rounded-lg bg-card"
        >
            <Streets />
            <path
                d={route}
                fill="none"
                strokeWidth="3"
                strokeDasharray="6 6"
                className="stroke-accent"
            />
            <circle cx="40" cy="170" r="7" className="fill-ink" />
            <DestinationPin />
            <g className="motion-reduce:hidden">
                <Bike />
                <animateMotion dur="7s" repeatCount="indefinite" path={route} />
            </g>
            <g transform="translate(140 110)" className="hidden motion-reduce:block">
                <Bike />
            </g>
        </svg>
    );
}

function Streets() {
    return (
        <g strokeWidth="10" className="stroke-paper" fill="none">
            <path d="M0 140 H290" />
            <path d="M0 80 H290" />
            <path d="M110 0 V210" />
            <path d="M210 0 V210" />
        </g>
    );
}

function DestinationPin() {
    return (
        <g transform="translate(250 50)">
            <path d="M0 -14 C 8 -14, 10 -6, 0 6 C -10 -6, -8 -14, 0 -14 Z" className="fill-alert" />
            <circle cy="-8" r="3" className="fill-paper" />
        </g>
    );
}
