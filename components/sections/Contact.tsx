import Link from "next/link";
import { site } from "@/data/site";
import { ColorSection } from "../ui/ColorSection";
import { Reveal } from "../ui/Reveal";
import { RevealTitle } from "../ui/RevealTitle";

const externalLinks = [
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.github, label: "GitHub" },
    { href: site.links.cv, label: "Download CV" },
];

export function Contact() {
    return (
        <ColorSection id="contact" tone="orange" shape="circle">
            <div className="page-container flex flex-col gap-6 py-10 sm:gap-9 sm:pt-24 sm:pb-18">
                <RevealTitle className="font-serif text-[clamp(44px,11vw,132px)] leading-[1.02] tracking-[-0.02em]">
                    Building something great?{" "}
                    <em className="text-accent block">I’d love to help.</em>
                </RevealTitle>
                <Reveal
                    delay={200}
                    className="flex flex-col gap-4 text-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10"
                >
                    <a
                        href={`mailto:${site.email}`}
                        className="link-underline w-fit font-serif text-[clamp(22px,2.4vw,30px)] break-all hover:text-accent"
                    >
                        {site.email}
                    </a>
                    {externalLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="link-underline w-fit hover:text-accent"
                        >
                            {link.label} ↗
                        </a>
                    ))}
                    <Link href="/moka" className="link-underline w-fit hover:text-accent">
                        Meet Moka →
                    </Link>
                </Reveal>
            </div>
        </ColorSection>
    );
}
