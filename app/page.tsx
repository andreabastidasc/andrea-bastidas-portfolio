import { About } from "@/components/sections/about/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/hero/Hero";
import { SelectedWork } from "@/components/sections/work/SelectedWork";
import { Toolbox } from "@/components/sections/toolbox/Toolbox";
import { Statement } from "@/components/sections/statement/Statement";
import { Ticker } from "@/components/sections/Ticker";

export default function Home() {
    return (
        <main>
            <Hero />
            <Ticker />
            <Statement />
            <About />
            <SelectedWork />
            <Toolbox />
            <Contact />
        </main>
    );
}
