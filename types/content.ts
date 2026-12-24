export type Screenshot = {
    label: string;
    src?: string;
    alt?: string;
};

export type FlowStep = {
    kicker: string;
    title: string;
    detail: string;
};

export type Impact = {
    headline: string;
    detail: string;
};

export type ProductVisual =
    | "intake"
    | "irrigation"
    | "mobile"
    | "impact"
    | "tracking"
    | "config"
    | "storefront"
    | "patient"
    | "hydration";

export type Product = {
    kicker: string;
    name: string;
    title: string;
    description: string;
    business: string;
    visual?: ProductVisual;
};

export type CardInfo = {
    tone: "mint" | "orange" | "lime";
    tags: string;
    art: "kilimo" | "oracle" | "bowery";
};

export type Project = {
    slug: string;
    index: string;
    company: string;
    years: string;
    title: string;
    summary: string;
    lead: string;
    stack: string[];
    meta: { label: string; value: string }[];
    screenshots?: [Screenshot, Screenshot];
    context: string;
    challenge?: string;
    role?: string[];
    products?: Product[];
    contributions?: string[];
    flow: FlowStep[];
    impact: Impact[];
    card: CardInfo;
};

export type StackGroup = {
    group: string;
    items: string;
};
