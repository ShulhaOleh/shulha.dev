import { AboutPanel } from "./components/about.tsx";
import { ProjectsPanel } from "./components/projects.tsx";
import { Sidebar } from "./components/sidebar.tsx";
import type { ViewModel } from "./data.ts";
import { iconSprite } from "./icons.ts";
import { sized } from "./images.ts";
import { personJsonLd } from "./seo.ts";
import { type Theme, themeScript } from "./theme.ts";

const bootScript = `(()=>{const d=document.documentElement;d.classList.add("js");d.dataset.tab=location.hash==="#projects"?"projects":"about";d.dataset.filter="all"})()`;

// kitajs doesn't type `media` on <meta>.
function themeColor(color: string, scheme: Theme): string {
    return `<meta name="theme-color" content="${color}" media="(prefers-color-scheme: ${scheme})" data-scheme="${scheme}">`;
}

// Tags every page shares. Asset paths are relative to .build/, where the pages are written.
export function BaseHead({ vm, title }: { vm: ViewModel; title: string }) {
    return (
        <>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title safe>{title}</title>
            <meta name="color-scheme" content="light dark" />
            {themeColor("#fbf1c7", "light")}
            {themeColor("#282828", "dark")}
            <script>{themeScript}</script>
            <link rel="icon" href={sized(vm.avatar, 32)} />
            <link rel="apple-touch-icon" href={vm.avatar} />
            <link rel="stylesheet" href="../src/styles.css" />
        </>
    );
}

export function Page({ vm }: { vm: ViewModel }) {
    const { profile } = vm;
    const ogImage = `${profile.url}/og.png`;
    const content = (
        <div class="mx-auto grid max-w-250 gap-12 px-5 py-10 md:grid-cols-[250px_minmax(0,1fr)] md:gap-16 md:px-10 md:py-16">
            <Sidebar vm={vm} />
            <main class="min-w-0">
                <AboutPanel vm={vm} />
                <ProjectsPanel vm={vm} />
            </main>
        </div>
    );
    const sprite = iconSprite();

    return (
        <>
            {"<!doctype html>"}
            <html lang="en">
                <head>
                    <BaseHead vm={vm} title={profile.name} />
                    <meta name="description" content={profile.description} />
                    <link rel="canonical" href={`${profile.url}/`} />

                    <meta property="og:type" content="website" />
                    <meta property="og:url" content={`${profile.url}/`} />
                    <meta property="og:title" content={profile.name} />
                    <meta property="og:description" content={profile.description} />
                    <meta property="og:image" content={ogImage} />
                    <meta property="og:image:width" content="1200" />
                    <meta property="og:image:height" content="630" />
                    <meta name="twitter:card" content="summary_large_image" />

                    <script type="application/ld+json">{personJsonLd(profile)}</script>

                    <script>{bootScript}</script>
                    <script type="module" src="../src/client.ts"></script>
                </head>
                <body>
                    {sprite}
                    {content}
                </body>
            </html>
        </>
    );
}
