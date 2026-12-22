import type { Project } from "@/types/content";

export const projects: Project[] = [
    {
        slug: "kilimo",
        index: "01",
        company: "Kilimo",
        years: "2023 → now",
        title: "Helping farmers grow more with less water, and giving it back to the basins",
        summary:
            "Kilimo helps farmers irrigate with data, so they use less water and the water saved goes back to the basins. I'm the frontend reference in a small team, I take part in product decisions, and I build across web, mobile, backend and AI agents.",
        lead: "Kilimo turns satellite imagery, weather data and field records into irrigation decisions. I help decide what we build and then build it, from the AI agent that reads farmers' documents to the app they use in the field.",
        stack: ["Azure OpenAI", "LangChain", "FastAPI", "React", "Next.js", "Angular"],
        meta: [
            { label: "Role", value: "Full-Stack Developer · Frontend Lead" },
            { label: "Timeline", value: "2023 → Present" },
            { label: "Team", value: "Small product team, close to agronomy and business" },
            {
                label: "Stack",
                value: "React, Next.js, Angular, React Native, Django, FastAPI, Azure OpenAI, LangChain, AWS, Azure",
            },
        ],
        context:
            "Kilimo is an agtech company built around smart irrigation. Its software tells farmers when and how much to irrigate, so they save water without putting the crop at risk. The water saved is measured as volumetric water benefits and returned to the basins, which makes the impact something you can track project by project.",
        role: [
            "Frontend reference for the company: I set the direction for our web and mobile interfaces and how we build them.",
            "Part of the product decisions: I join product meetings, shape scope with design and business, and set deadlines with a small team.",
            "Full-stack when the product needs it: React, Next.js, Angular and React Native on the front, Django and FastAPI on the back, AWS and Azure to ship.",
            "AI agents in production: I build multi-agent features with Azure OpenAI and LangChain, and traveled to Uruguay to work with Microsoft on AI agent hackathons.",
        ],
        products: [
            {
                kicker: "AI agent",
                name: "Intake",
                title: "Any irrigation record, turned into structured data",
                description:
                    "Farmers send their irrigation history however they have it: handwritten notes, PDFs, photos or spreadsheets. An AI agent reads each file and returns a structured JSON that fills the form in the web app. The team reviews the result and records the criteria behind every change, so each number can be traced.",
                business:
                    "Onboarding a farm no longer depends on someone typing records by hand, and every decision is documented.",
                visual: "intake",
            },
            {
                kicker: "Web platform",
                name: "Irrigation",
                title: "Irrigation recommendations backed by data",
                description:
                    "The platform combines satellite imagery, data collected by web scrapers and records loaded by clients to estimate the useful water in each sector. Half-moon gauges show at a glance which sectors are inside the safe zone, and the platform recommends how long to irrigate in the next days.",
                business:
                    "Farmers know when and how much to irrigate, which saves water without risking the harvest.",
                visual: "irrigation",
            },
            {
                kicker: "Mobile app",
                name: "Kilimo app",
                title: "The same platform, built for the field",
                description:
                    "The mobile app shares the platform's data and logic, with an interface designed for phones and offline support, so farmers can check their sectors and log irrigation and rainfall where there's no signal. It's public on Google Play.",
                business:
                    "Records are captured in the field when they happen, which makes every recommendation more accurate.",
                visual: "mobile",
            },
            {
                kicker: "Impact tracking",
                name: "M&M",
                title: "Measuring the water we give back",
                description:
                    "An internal tool, also used by some corporate clients, that tracks the volumetric water benefits of each project against its target, period by period. It shows data reliability, what's missing and which reports are due next.",
                business:
                    "It turns field data into proof of impact for clients, and helps the team deliver reports on time.",
                visual: "impact",
            },
        ],
        flow: [
            {
                kicker: "Inputs",
                title: "Field data",
                detail: "Satellite imagery · Web scrapers · Client records",
            },
            { kicker: "AI layer", title: "Agents", detail: "LangChain · Azure OpenAI" },
            { kicker: "Services", title: "APIs", detail: "Django · FastAPI · AWS · Azure" },
            {
                kicker: "Products",
                title: "Web, mobile, M&M",
                detail: "React · Next.js · Angular · React Native",
            },
        ],
        impact: [
            {
                headline: "Faster onboarding",
                detail: "The Intake agent replaces manual data entry from documents in any format.",
            },
            {
                headline: "Decisions in the field",
                detail: "Irrigation recommendations per sector, on the web and in an offline-ready app.",
            },
            {
                headline: "Measurable impact",
                detail: "Volumetric water benefits tracked per project and period.",
            },
        ],
    },
    {
        slug: "oracle",
        index: "02",
        company: "Oracle",
        years: "2022 → 2023",
        title: "Modernizing e-commerce used across Latin America",
        summary:
            "Led the move from Knockout.js to React, making storefronts in several countries easier to maintain and evolve, while keeping clients and stakeholders aligned on the roadmap.",
        lead: "Moving storefront features from Knockout.js to React, so platforms in several countries are easier to maintain and keep evolving.",
        stack: ["React", "Knockout.js", "E-commerce"],
        meta: [
            { label: "Role", value: "Frontend Developer" },
            { label: "Timeline", value: "2022 → 2023" },
            {
                label: "Team",
                value: "Remote, multicultural teams across Brazil and LATAM · [team size]",
            },
            { label: "Stack", value: "React, Knockout.js, JavaScript, e-commerce platforms" },
        ],
        screenshots: [
            { label: "[Screenshot: storefront before / after, or a public page]" },
            { label: "[Screenshot: migrated component]" },
        ],
        context:
            "Oracle’s e-commerce platforms power online stores for clients in multiple Latin American countries. Much of the frontend was built on Knockout.js, which made long-term maintenance and new features harder.",
        challenge:
            "[Describe the problem in 2–3 sentences: what made the legacy frontend costly, what the client needed, and how the migration had to happen without disrupting live stores.]",
        contributions: [
            "Led the migration of components and features from Knockout.js to React.",
            "Worked directly with clients and stakeholders to coordinate roadmap and functional definitions.",
            "Kept technical and business goals aligned across remote teams in Brazil and LATAM.",
            "Took part in estimation, planning and delivery so releases stayed predictable and high quality.",
        ],
        flow: [
            {
                kicker: "Before",
                title: "Knockout.js features",
                detail: "Legacy storefront components",
            },
            {
                kicker: "Plan",
                title: "Roadmap with clients",
                detail: "Scope and priorities agreed with stakeholders",
            },
            {
                kicker: "Build",
                title: "React components",
                detail: "Rebuilt features, ready to evolve",
            },
            {
                kicker: "Ship",
                title: "Multi-country release",
                detail: "Live across LATAM storefronts",
            },
        ],
        impact: [
            {
                headline: "Easier to maintain",
                detail: "A modern React frontend that is simpler to evolve long term.",
            },
            {
                headline: "Predictable releases",
                detail: "Agile planning kept delivery on track across distributed teams.",
            },
            {
                headline: "[Your metric]",
                detail: "[e.g. components migrated, countries or stores reached]",
            },
        ],
    },
    {
        slug: "bowery-creative",
        index: "03",
        company: "Bowery Creative",
        years: "2021 → 2022",
        title: "Faster time-to-market for startup MVPs",
        summary:
            "Helped clients in hospitality, healthcare and e-commerce go from idea to validated product, joining functional definition, quick user validation and continuous delivery.",
        lead: "Helping clients in hospitality, healthcare and e-commerce go quickly from idea to a validated product.",
        stack: ["Next.js", "React Native", "Drupal", "WordPress"],
        meta: [
            { label: "Role", value: "Frontend Developer" },
            { label: "Timeline", value: "2021 → 2022" },
            {
                label: "Team",
                value: "Small agile teams, working closely with clients · [team size]",
            },
            { label: "Stack", value: "React, Next.js, React Native, Drupal, WordPress" },
        ],
        screenshots: [
            { label: "[Screenshot: a client site or MVP you can show publicly]" },
            { label: "[Screenshot: mobile view]" },
        ],
        context:
            "Bowery Creative builds digital products for brands and startups. Each client had different business needs, from hospitality and healthcare to e-commerce, and many needed to launch and validate new ideas fast.",
        challenge:
            "[Describe one project in 2–3 sentences: the client’s goal, the deadline or constraint, and what a successful launch looked like.]",
        contributions: [
            "Built interfaces and user experiences with React, Next.js and React Native, plus CMS platforms like Drupal and WordPress.",
            "Built products and MVPs in startup settings, joining functional definition and rapid user validation.",
            "Shipped through continuous delivery to shorten time-to-market for new initiatives.",
            "Added testing and automation, and contributed to technical decisions and product prioritization.",
        ],
        flow: [
            {
                kicker: "Define",
                title: "Functional definition",
                detail: "Goals and scope with the client",
            },
            { kicker: "Build", title: "MVP", detail: "React · Next.js · React Native · CMS" },
            {
                kicker: "Validate",
                title: "Quick user validation",
                detail: "Learn early, adjust fast",
            },
            { kicker: "Ship", title: "Continuous delivery", detail: "Frequent, tested releases" },
        ],
        impact: [
            {
                headline: "Faster launches",
                detail: "MVPs and continuous delivery sped up time-to-market for new initiatives.",
            },
            {
                headline: "Fit to each business",
                detail: "Solutions adapted to very different industries and needs.",
            },
            {
                headline: "[Your metric]",
                detail: "[e.g. MVPs launched, weeks from kickoff to launch]",
            },
        ],
    },
];

export function getProject(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
    const index = projects.findIndex((project) => project.slug === slug);
    return projects[(index + 1) % projects.length];
}
