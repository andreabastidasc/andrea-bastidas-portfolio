const styles = `
@keyframes intro-curtain {
    from { transform: translateY(0); }
    to { transform: translateY(-100%); visibility: hidden; }
}
@keyframes intro-letter {
    from { opacity: 0; transform: translateY(0.4em) rotate(-6deg); }
    to { opacity: 1; transform: translateY(0) rotate(0); }
}
.intro-curtain { animation: intro-curtain 1s cubic-bezier(0.8, 0, 0.2, 1) 0.95s both; }
.intro-letter { display: inline-block; animation: intro-letter 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
@media (prefers-reduced-motion: reduce) {
    .intro-curtain { display: none; }
}
`;

const letters = Array.from("Andre");

export function IntroCurtain() {
    return (
        <>
            <style>{styles}</style>
            <div
                aria-hidden="true"
                className="intro-curtain pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-accent"
            >
                <span className="font-serif text-[clamp(64px,12vw,160px)] leading-none tracking-[-0.03em] text-paper">
                    {letters.map((letter, index) => (
                        <span
                            key={index}
                            className="intro-letter"
                            style={{ animationDelay: `${index * 0.07}s` }}
                        >
                            {letter}
                        </span>
                    ))}
                    <span className="intro-letter text-ink" style={{ animationDelay: "0.45s" }}>
                        .
                    </span>
                </span>
            </div>
        </>
    );
}
