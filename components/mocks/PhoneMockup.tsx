import Image from "next/image";

const screens = [
    {
        src: "/work/kilimo/mobile-sectors.png",
        alt: "Kilimo app: list of sectors with their useful water",
    },
    {
        src: "/work/kilimo/mobile-activities.png",
        alt: "Kilimo app: irrigation and rainfall activities of a sector",
    },
];

export function PhoneMockup() {
    return (
        <figure className="m-0 flex min-w-0 flex-col gap-2.5">
            <div className="flex items-start justify-center gap-4 rounded-xl bg-card px-4 pt-8 pb-12 sm:gap-8 sm:px-8">
                {screens.map((screen, index) => (
                    <div
                        key={screen.src}
                        className={`w-[46%] max-w-[240px] rounded-[2rem] bg-ink p-1.5 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)] sm:p-2 ${
                            index === 1 ? "translate-y-6 sm:translate-y-10" : ""
                        }`}
                    >
                        <Image
                            src={screen.src}
                            alt={screen.alt}
                            width={454}
                            height={940}
                            sizes="(min-width: 640px) 240px, 45vw"
                            className="h-auto w-full rounded-[1.6rem]"
                        />
                    </div>
                ))}
            </div>
            <figcaption className="font-mono text-[11px] text-muted">
                Public screenshots from the Kilimo app on Google Play.
            </figcaption>
        </figure>
    );
}
