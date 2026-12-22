import type { Project } from "@/types/content";

export const projects: Project[] = [
    {
        slug: "kilimo",
        index: "01",
        company: "Kilimo",
        years: "2023 → now",
        title: "AI agents for water-smart farming",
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
        title: "Modernizing e-commerce across Latin America",
        summary:
            "Helped retailers across Latin America move their online stores to a modern React frontend without stopping sales, including payments and live order tracking.",
        lead: "Retailers across Latin America, in countries like Brazil, Chile and Nicaragua, ran their online stores on Oracle Commerce. I led the move of their frontends to React across the whole shopping experience, up to payments, and worked with each client every week.",
        stack: ["React", "Knockout.js", "Oracle Commerce"],
        meta: [
            { label: "Role", value: "Frontend Developer" },
            { label: "Timeline", value: "2022 → 2023" },
            {
                label: "Industries",
                value: "Retail, fashion, pharmacy and hardware, across Latin America",
            },
            {
                label: "Stack",
                value: "React, Knockout.js, Oracle Commerce Storefront, JSON configuration",
            },
        ],
        context:
            "For retailers in fashion, pharmacy, hardware and more, the online store is a core sales channel. Theirs ran on Oracle Commerce with a Knockout.js frontend, an aging stack that made every change slow and expensive. They needed a storefront that could keep up with what customers expect today, and they couldn't afford to stop selling while getting there.",
        role: [
            "Delivered the complete shopping experience in React, so each retailer moved to a modern storefront without pausing sales.",
            "Brought a delivery-app experience to every store, with integrated payments and live order tracking that let customers pay and follow their order without leaving the site.",
            "Gave clients control over their own operations by shaping the Storefront's back-office forms around their processes, so everyday changes no longer depended on developers.",
            "Kept business and engineering aligned through weekly reviews with each client, turning feedback into clear priorities and predictable releases.",
        ],
        products: [
            {
                kicker: "Checkout",
                name: "Payments & live tracking",
                title: "From cart to doorstep, in one flow",
                description:
                    "In online retail, what happens after the payment matters as much as the purchase. Across all the stores, the React checkout integrated the payment gateway and added live tracking, so customers could watch their courier on the map until the order arrived.",
                business:
                    "Customers get the experience they expect from delivery apps, and the store keeps them engaged after the purchase.",
                visual: "tracking",
            },
            {
                kicker: "Back office",
                name: "Configurable forms",
                title: "A storefront that doubles as a back office",
                description:
                    "Oracle Commerce generates its admin forms from configuration. Designing those schemas around how each client works turned the storefront into the tool their teams use to manage products and data.",
                business:
                    "Clients run their day-to-day operations themselves, without waiting for a new release.",
                visual: "config",
            },
            {
                kicker: "Storefront",
                name: "React migration",
                title: "The whole storefront, rebuilt in React",
                description:
                    "The migration moved feature by feature, so the stores never stopped selling. Each release replaced part of the legacy code with React components that are easier to test, reuse and evolve.",
                business:
                    "A modern frontend lowers the cost of every change, so new features reach customers sooner.",
            },
        ],
        flow: [
            { kicker: "Before", title: "Knockout.js", detail: "Legacy storefront, slow to change" },
            {
                kicker: "Plan",
                title: "Weekly with clients",
                detail: "Progress, scope and priorities",
            },
            {
                kicker: "Build",
                title: "React + configuration",
                detail: "Storefront components and back-office forms",
            },
            {
                kicker: "Ship",
                title: "Across Latin America",
                detail: "Brazil · Chile · Nicaragua and more",
            },
        ],
        impact: [
            {
                headline: "Modern stores, no downtime",
                detail: "Retailers across Latin America moved to React while their stores kept selling.",
            },
            {
                headline: "A complete purchase flow",
                detail: "Integrated payments and live order tracking in every store.",
            },
            {
                headline: "Autonomous clients",
                detail: "Back-office forms that let each team manage its own data.",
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
