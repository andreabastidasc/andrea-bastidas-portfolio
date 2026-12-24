type HoverLettersProps = {
    text: string;
    className?: string;
};

export function HoverLetters({ text, className = "" }: HoverLettersProps) {
    return (
        <span aria-hidden="true" className={className}>
            {Array.from(text).map((letter, index) =>
                letter === " " ? (
                    " "
                ) : (
                    <span
                        key={index}
                        className="inline-block cursor-pointer transition-[color,transform] duration-[1200ms] ease-out hover:-translate-y-[0.04em] hover:text-accent hover:duration-75"
                    >
                        {letter}
                    </span>
                ),
            )}
        </span>
    );
}
