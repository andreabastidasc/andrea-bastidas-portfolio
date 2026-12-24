import Image from "next/image";
import { PhoneFrame, PhoneStage } from "./phone";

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
        <PhoneStage caption="Public screenshots from the Kilimo app on Google Play.">
            {screens.map((screen, index) => (
                <PhoneFrame key={screen.src} offset={index === 1}>
                    <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={454}
                        height={940}
                        sizes="(min-width: 640px) 240px, 45vw"
                        className="h-full w-full object-cover"
                    />
                </PhoneFrame>
            ))}
        </PhoneStage>
    );
}
