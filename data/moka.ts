export type MokaMoment = {
    time: string;
    title: string;
    text: string;
    image: string;
    alt: string;
};

export const mokaDay: MokaMoment[] = [
    {
        time: "08:30",
        title: "Daily",
        text: "Present, on camera, zero blockers.",
        image: "/moka/standup.webp",
        alt: "Moka on Andrea's lap during a video call",
    },
    {
        time: "10:00",
        title: "Toy QA",
        text: "Stress testing the rope. It passed, barely.",
        image: "/moka/tug.webp",
        alt: "Moka lying on the grass with a rope toy",
    },
    {
        time: "11:30",
        title: "Sunbeam break",
        text: "Following the light across the floor. Takes hours.",
        image: "/moka/sunbeam.webp",
        alt: "Moka lying in a patch of sunlight on a wooden floor",
    },
    {
        time: "14:00",
        title: "Cowork in Palermo",
        text: "Networking, mostly with people holding food.",
        image: "/moka/cowork.webp",
        alt: "Moka and Andrea taking a selfie at a cowork",
    },
    {
        time: "16:30",
        title: "Zoomies",
        text: "Scheduled. Unscheduled. Both.",
        image: "/moka/garden.webp",
        alt: "Moka standing in a garden, tail up and smiling",
    },
    {
        time: "18:30",
        title: "Fetching",
        text: "Ball is life. Everything else can wait.",
        image: "/moka/ball.webp",
        alt: "Moka lying on the grass with a tennis ball",
    },
    {
        time: "22:00",
        title: "Out of office",
        text: "Do not disturb. Will reply tomorrow.",
        image: "/moka/couch.webp",
        alt: "Moka resting her head on a fluffy blanket",
    },
];
