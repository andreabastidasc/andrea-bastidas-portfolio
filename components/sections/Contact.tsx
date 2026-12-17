import { site } from "@/data/site";

const externalLinks = [
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.github, label: "GitHub" },
    { href: site.links.cv, label: "Download CV" },
];

export function Contact() {
    return (
        <section id="contact" className="scroll-mt-6 border-t border-ink">
            <div className="page-container flex flex-col gap-6 py-10 sm:gap-9 sm:pt-24 sm:pb-18">
                <p className="font-mono text-[13px] text-muted">(06) CONTACT</p>
                <h2 className="font-serif text-[clamp(44px,11vw,132px)] leading-[0.92] tracking-[-0.03em]">
                    Let’s build <em className="text-accent">something</em> together.
                </h2>
                <div className="flex flex-col gap-4 text-lg sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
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
                </div>
            </div>
        </section>
    );
}
