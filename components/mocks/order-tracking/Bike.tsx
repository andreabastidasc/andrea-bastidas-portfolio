export function Bike() {
    return (
        <g>
            <circle r="13" className="fill-accent" />
            <g transform="translate(-8 -6)" fill="none" strokeWidth="1.6" className="stroke-paper">
                <circle cx="3" cy="9" r="3" />
                <circle cx="13" cy="9" r="3" />
                <path d="M3 9 L7 3 L11 9 M7 3 L10 3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
        </g>
    );
}
