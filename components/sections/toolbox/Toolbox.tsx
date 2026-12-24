import { stickers } from "@/data/stickers";
import { ColorSection } from "../../ui/ColorSection";
import { SectionHeading } from "../../ui/SectionHeading";
import { StickerBoard } from "./StickerBoard";

export function Toolbox() {
    return (
        <ColorSection id="stack" tone="cream" className="flex min-h-svh flex-col">
            <div className="page-container pt-14 sm:pt-28">
                <SectionHeading>
                    The <em>toolbox</em>
                </SectionHeading>
                <ul className="sr-only">
                    {stickers.map((sticker) => (
                        <li key={sticker.name}>{sticker.name}</li>
                    ))}
                </ul>
            </div>
            <div aria-hidden="true" className="flex flex-1 flex-col pb-24 sm:pb-40">
                <StickerBoard />
            </div>
        </ColorSection>
    );
}
