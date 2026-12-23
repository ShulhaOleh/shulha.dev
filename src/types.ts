import type { IconName } from './icons.ts'

export interface TextLink {
    text: string
    href: string
}

export type RichText = (string | TextLink)[]

export interface ContactLink {
    label: string
    href: string
    icon: IconName
    newTab?: boolean
}

export interface EducationDetail {
    label: string
    value: RichText
}

export interface Education {
    school: string
    degree: string
    years: string
    location: string
    details?: EducationDetail[]
    initials: string
    logo?: string
    href?: string
}

export interface Tech {
    name: string
    icon: IconName
}

export interface SkillGroup {
    name: string
    items: Tech[]
}

export interface Profile {
    name: string
    alternateNames: string[]
    role: string
    location: string
    languages: string[]
    githubLogin: string
    url: string
    title: string
    description: string
    intro: string
    links: ContactLink[]
    education: Education[]
    skills: SkillGroup[]
}

export interface BuiltProject {
    repo: string
    name: string
    description: string
    tech: Tech[]
    years?: string
    role?: string
    tag?: string
    wide?: boolean
    homepage?: string
    featured?: {
        summary: string
        // Rounded down by hand. The app's own updates count too, so it isn't a number of users.
        downloads?: string
    }
}

export interface CollapseRule {
    repo: string
    key: (pr: PullRequest) => string | undefined
    line: (prs: PullRequest[]) => { title: string; url?: string }
}

export interface ContributionRules {
    ignoreOwners: string[]
    collapse: CollapseRule[]
    maxPerRepo: number
}

export interface RepoSnapshot {
    nameWithOwner: string
    url: string
    description: string | null
    homepageUrl: string | null
    stars: number
    createdAt: string
    pushedAt: string
    owner: string
    // Tag of the release GitHub marks as latest; pre-releases and drafts never are.
    latestRelease: string | null
}

export interface PullRequest {
    repo: string
    repoUrl: string
    owner: string
    isPrivate: boolean
    title: string
    url: string
    number: number
    state: 'OPEN' | 'CLOSED' | 'MERGED'
    createdAt: string
    firstFile?: { path: string; changeType: string }
}

export interface GithubSnapshot {
    fetchedAt: string
    login: string
    repos: Record<string, RepoSnapshot>
    pullRequests: PullRequest[]
    avatars: Record<string, string>
}
