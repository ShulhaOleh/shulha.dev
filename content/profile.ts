import type { Profile } from "../src/types.ts";
import { tech } from "./tech.ts";

export const profile: Profile = {
    name: "Oleh Shulha",
    alternateNames: ["Олег Шульга", "ShulhaOleh"],
    role: "CS student, UAlbany",
    location: "Albany, NY",
    languages: ["English", "Ukrainian", "Russian"],
    githubLogin: "ShulhaOleh",
    url: "https://shulha.dev",
    description:
        "Computer Science student at the University at Albany. Rust and TypeScript. Building Modrex, maintaining Refract.",
    intro: "Computer Science student at the University at Albany. I write Rust, TypeScript and C#, and right now I'm building Modrex, a mod manager for Windows and Linux, and co-maintaining Refract, a Minecraft launcher. Looking for a software engineering internship.",
    links: [
        { label: "oleh@shulha.dev", href: "mailto:oleh@shulha.dev", icon: "mail" },
        { label: "ShulhaOleh", href: "https://github.com/ShulhaOleh", icon: "github" },
        { label: "oleh-shulha", href: "https://linkedin.com/in/oleh-shulha", icon: "linkedin" },
        { label: "oleh_shulha", href: "https://x.com/oleh_shulha", icon: "x" },
        { label: "shulha.dev", href: "https://www.instagram.com/shulha.dev", icon: "instagram" },
        {
            label: "resume.pdf",
            href: "/resume.pdf",
            icon: "file",
            newTab: true,
        },
    ],
    education: [
        {
            school: "University at Albany",
            degree: "B.S. Computer Science",
            years: "Feb 2026 – Dec 2027 (expected)",
            location: "Albany, NY",
            details: [
                { label: "gpa", value: ["4.0 / 4.0"] },
                {
                    label: "honors",
                    value: [
                        {
                            text: "Dean’s List, Spring 2026",
                            href: "https://ualbany.meritpages.com/stories/UAlbany-Recognizes-Oleh-Shulha-for-Spring-2026-Dean-s-List/192432845",
                        },
                    ],
                },
                {
                    label: "coursework",
                    value: [
                        "Design and Analysis of Algorithms, Database Systems, Principles of Programming Languages, C and Computer Organization, Discrete Structures",
                    ],
                },
            ],
            initials: "UA",
            logo: "content/logos/ualbany.png",
            href: "https://www.linkedin.com/school/university-at-albany/",
        },
        {
            school: "Kharkiv Computer Applied College",
            degree: "Associate Degree in Software Engineering",
            years: "Sep 2021 – Jun 2025",
            location: "Kharkiv, Ukraine",
            details: [
                { label: "gpa", value: ["3.88 / 4.0"] },
                { label: "honors", value: ["Full scholarship for academic excellence"] },
                { label: "equivalent", value: ["Two-year U.S. degree"] },
                {
                    label: "coursework",
                    value: [
                        "Algorithms and Data Structures, Object-Oriented Programming, Databases, Operating Systems, Computer Networks, Software Testing",
                    ],
                },
                {
                    label: "diploma",
                    value: [
                        {
                            text: "Medical Clinic Management System",
                            href: "https://github.com/ShulhaOleh/DiplomaProject",
                        },
                    ],
                },
            ],
            initials: "KC",
            logo: "content/logos/compcollege.png",
            href: "https://www.linkedin.com/school/compcollege/",
        },
        {
            school: "IT STEP Academy",
            degree: "Certificate in Software Engineering",
            years: "Feb 2018 – Jan 2022",
            location: "Kharkiv, Ukraine",
            initials: "IT",
            logo: "content/logos/itstep.jpg",
            href: "https://www.linkedin.com/company/step-it-academy",
        },
    ],
    skills: [
        {
            name: "languages",
            items: [
                tech.rust,
                tech.typescript,
                tech.csharp,
                tech.cplusplus,
                tech.javascript,
                tech.python,
            ],
        },
        {
            name: "frameworks",
            items: [tech.tauri, tech.react, tech.wpfWinforms],
        },
        {
            name: "runtimes",
            items: [tech.nodejs, tech.bun],
        },
        {
            name: "databases",
            items: [tech.postgresql, tech.mysql, tech.sqlite],
        },
        {
            name: "tools",
            items: [tech.git, tech.neovim, tech.linux],
        },
    ],
};
