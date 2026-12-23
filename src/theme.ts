export type Theme = "light" | "dark";

// Also inlined into every page's <head> as source, so it can't use anything outside its own body.
export function applyTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme;
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
        meta.media = meta.dataset.scheme === theme ? "all" : "not all";
    }
}

// Runs before the first paint, so a saved theme doesn't flash the system one.
export const themeScript = `{const theme=localStorage.getItem("theme");if(theme)(${applyTheme.toString()})(theme)}`;
