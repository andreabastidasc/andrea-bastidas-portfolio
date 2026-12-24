import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/hero/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Stack } from "@/components/sections/Stack";
import { Statement } from "@/components/sections/statement/Statement";
import { Ticker } from "@/components/sections/Ticker";

export default function Home() {
    return (
        <main>
            <Hero />
            <Ticker />
            <Statement />
            <SelectedWork />
            <Experience />
            <Stack />
            <About />
            <Contact />
        </main>
    );
}
