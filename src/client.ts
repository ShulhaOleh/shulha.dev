import { applyTheme, type Theme } from './theme.ts'

type Tab = 'about' | 'projects'

const root = document.documentElement
const tabLinks = document.querySelectorAll<HTMLAnchorElement>('[data-tab-link]')
const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter-button]')
const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')

function currentTab(): Tab {
    return location.hash === '#projects' ? 'projects' : 'about'
}

function showTab(tab: Tab): void {
    root.dataset.tab = tab
    for (const link of tabLinks) {
        if (link.dataset.tabLink === tab) link.setAttribute('aria-current', 'page')
        else link.removeAttribute('aria-current')
    }
}

function setFilter(filter: string): void {
    root.dataset.filter = filter
    for (const button of filterButtons) {
        button.setAttribute('aria-pressed', String(button.dataset.filterButton === filter))
    }
}

function currentTheme(): Theme {
    const saved = root.dataset.theme as Theme | undefined
    return saved ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
}

// Cross-fades the page where the browser can; styles.css sets the timing.
function switchTheme(theme: Theme): void {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !('startViewTransition' in document)) applyTheme(theme)
    else document.startViewTransition(() => applyTheme(theme))
}

themeToggle?.addEventListener('click', () => {
    const theme = currentTheme() === 'dark' ? 'light' : 'dark'
    switchTheme(theme)
    localStorage.setItem('theme', theme)
})

// A newly opened tab starts at the top. Entries already in the history are marked as visited,
// so Back and Forward keep the scroll position the browser restores.
window.addEventListener('hashchange', () => {
    showTab(currentTab())
    if (history.state === 'visited') return
    history.replaceState('visited', '')
    scrollTo(0, 0)
})

for (const button of filterButtons) {
    button.addEventListener('click', () => setFilter(button.dataset.filterButton ?? 'all'))
}

showTab(currentTab())
history.replaceState('visited', '')
