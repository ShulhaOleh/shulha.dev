import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as si from 'simple-icons'
import { optimize } from 'svgo'

const root = join(import.meta.dir, '..')
const lucideDir = join(root, 'node_modules', 'lucide-static', 'icons')
const localDir = join(root, 'content', 'icons')

const lucide = {
    pin: 'map-pin',
    languages: 'languages',
    about: 'user-round',
    projects: 'folder-git-2',
    external: 'arrow-up-right',
    back: 'arrow-left',
    merged: 'git-merge',
    open: 'git-pull-request',
    star: 'star',
    mail: 'mail',
    file: 'file-text',
    sun: 'sun',
    moon: 'moon',
    sql: 'database',
} as const

// Icons that lucide and simple-icons don't have are stored in content/icons.
const local = {
    linkedin: { stroke: true, viewBox: '0 0 24 24' },
    csharp: { stroke: false, viewBox: '0 0 128 128' },
    mysql: { stroke: false, viewBox: '0 0 128 128' },
} as const

const brands = {
    github: si.siGithub,
    instagram: si.siInstagram,
    x: si.siX,
    rust: si.siRust,
    typescript: si.siTypescript,
    javascript: si.siJavascript,
    dotnet: si.siDotnet,
    cplusplus: si.siCplusplus,
    python: si.siPython,
    postgresql: si.siPostgresql,
    sqlite: si.siSqlite,
    tauri: si.siTauri,
    react: si.siReact,
    nodejs: si.siNodedotjs,
    bun: si.siBun,
    bash: si.siGnubash,
    git: si.siGit,
    githubactions: si.siGithubactions,
    neovim: si.siNeovim,
    linux: si.siLinux,
} as const

export type IconName = keyof typeof lucide | keyof typeof local | keyof typeof brands

interface IconData {
    body: string
    stroke: boolean
    viewBox: string
}

function svgBody(file: string): string {
    const svg = readFileSync(file, 'utf8')
    const open = svg.indexOf('>', svg.indexOf('<svg')) + 1
    return svg.slice(open, svg.lastIndexOf('</svg>')).replace(/\s+/g, ' ').trim()
}

const icons = new Map<IconName, IconData>()

for (const [name, file] of Object.entries(lucide)) {
    const body = svgBody(join(lucideDir, `${file}.svg`))
    icons.set(name as IconName, { body, stroke: true, viewBox: '0 0 24 24' })
}

for (const [name, { stroke, viewBox }] of Object.entries(local)) {
    const svg = svgBody(join(localDir, `${name}.svg`))
    // Filled icons take the text color, so their own fills are removed.
    const body = stroke ? svg : svg.replace(/\s?fill="[^"]*"/g, '')
    icons.set(name as IconName, { body, stroke, viewBox })
}

for (const [name, icon] of Object.entries(brands)) {
    icons.set(name as IconName, {
        body: `<path d="${icon.path}"/>`,
        stroke: false,
        viewBox: '0 0 24 24',
    })
}

const strokePaint =
    'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'

// Each icon is drawn once in a sprite and every use points at it, so repeated icons cost a few bytes.
const used = new Set<IconName>()

export function iconSvg(name: IconName, className: string): string {
    if (!icons.has(name)) throw new Error(`Unknown icon: ${name}`)
    used.add(name)
    return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`
}

const optimized = new Map<IconName, string>()

// Rounds path data to 2 decimals, which is far below a pixel at icon sizes and cuts the sprite
// by about a third. If svgo can't handle an icon, the original drawing is used.
function optimizedBody(name: IconName, icon: IconData, paint: string): string {
    const cached = optimized.get(name)
    if (cached !== undefined) return cached
    let body = icon.body
    try {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.viewBox}" ${paint}>${icon.body}</svg>`
        const { data } = optimize(svg, { multipass: true, floatPrecision: 2 })
        body = data.slice(data.indexOf('>') + 1, data.lastIndexOf('</svg>'))
    } catch (error) {
        console.warn(`svgo couldn't optimize the ${name} icon, using it as is.`, error)
    }
    optimized.set(name, body)
    return body
}

// Call after the rest of the page is rendered, so every icon it used is known.
export function iconSprite(): string {
    const symbols = [...used].map((name) => {
        const icon = icons.get(name)!
        const paint = icon.stroke ? strokePaint : 'fill="currentColor"'
        const body = optimizedBody(name, icon, paint)
        return `<symbol id="i-${name}" viewBox="${icon.viewBox}" ${paint}>${body}</symbol>`
    })
    used.clear()
    return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" class="absolute" aria-hidden="true">${symbols.join('')}</svg>`
}
