export const site = {
    name: "Andrea Bastidas",
    role: "Senior Full-Stack Developer",
    location: "Buenos Aires",
    timeZone: "America/Argentina/Buenos_Aires",
    email: "andrea.bcolina@gmail.com",
    links: {
        linkedin: "https://www.linkedin.com/in/andreabastidasc",
        github: "https://github.com/andreabastidasc",
        cv: "/cv/AndreaBastidas-CV.pdf",
    },
} as const;

export const navigation = [
    { href: "/#about", label: "About" },
    { href: "/#work", label: "Work" },
    { href: "/#stack", label: "Stack" },
    { href: "/#contact", label: "Contact" },
] as const;
