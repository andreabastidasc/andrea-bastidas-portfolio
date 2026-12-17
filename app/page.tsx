import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Stack } from "@/components/sections/Stack";
import { Ticker } from "@/components/sections/Ticker";

export default function Home() {
    return (
        <main>
            <Hero />
            <Ticker />
            <SelectedWork />
            <Experience />
            <Stack />
            <About />
            <Contact />
        </main>
    );
}
