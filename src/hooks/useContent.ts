// ── Raw imports ────────────────────────────────────────────────
const heroRaw = import.meta.glob('../content/hero.md', { query: '?raw', import: 'default', eager: true })
const expRaw = import.meta.glob('../content/experience/*.md', { query: '?raw', import: 'default', eager: true })
const skillsRaw = import.meta.glob('../content/skills.md', { query: '?raw', import: 'default', eager: true })
const contactRaw = import.meta.glob('../content/contact.md', { query: '?raw', import: 'default', eager: true })

// ── Types ──────────────────────────────────────────────────────
export interface HeroContent {
  tagline: string
  bio: string
  photo: string
  cta_primary: string
  cta_secondary: string
}

export interface ExperienceEntry {
  slug: string
  company: string
  company_short: string
  role: string
  period: string
  type: 'work' | 'education'
  order: number
  logo: string
  highlight: string
}

// ── Simple frontmatter parser (no Node.js deps) ────────────────
function parseFrontmatter(raw: string): { data: Record<string, string | number>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw.trim() }

  const data: Record<string, string | number> = {}
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const key = line.slice(0, colon).trim()
    const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, '')
    if (val === '') continue
    data[key] = isNaN(Number(val)) || val === '' ? val : Number(val)
  }

  return { data, content: match[2].trim() }
}

// ── Loaders ────────────────────────────────────────────────────
export function getHeroContent(): HeroContent {
  const raw = heroRaw['../content/hero.md'] as string | undefined
  if (!raw) return { tagline: '', bio: '', photo: '', cta_primary: 'View my work', cta_secondary: 'Get in touch' }
  const { data } = parseFrontmatter(raw)
  return {
    tagline: String(data.tagline ?? ''),
    bio: String(data.bio ?? ''),
    photo: String(data.photo ?? ''),
    cta_primary: String(data.cta_primary ?? 'View my work'),
    cta_secondary: String(data.cta_secondary ?? 'Get in touch'),
  }
}

export function getExperienceEntries(): ExperienceEntry[] {
  return Object.entries(expRaw)
    .map(([path, raw]) => {
      const slug = path.replace('../content/experience/', '').replace('.md', '')
      const { data, content } = parseFrontmatter(raw as string)
      return {
        slug,
        company: String(data.company ?? ''),
        company_short: String(data.company_short ?? data.company ?? ''),
        role: String(data.role ?? ''),
        period: String(data.period ?? ''),
        type: (String(data.type ?? 'work')) as 'work' | 'education',
        order: Number(data.order ?? 99),
        logo: String(data.logo ?? ''),
        highlight: content,
      }
    })
    .sort((a, b) => a.order - b.order)
}

export interface SkillItem {
  name: string
  category: string
}

export interface ContactContent {
  email: string
  linkedin: string
}

export function getContactContent(): ContactContent {
  const raw = contactRaw['../content/contact.md'] as string | undefined
  if (!raw) return { email: '', linkedin: '' }
  const { data } = parseFrontmatter(raw)
  return {
    email: String(data.email ?? ''),
    linkedin: String(data.linkedin ?? ''),
  }
}

export function getSkills(): SkillItem[] {
  const raw = skillsRaw['../content/skills.md'] as string | undefined
  if (!raw) return []
  // Parse ##-headed groups (no frontmatter needed)
  const items: SkillItem[] = []
  let currentCategory = ''
  for (const line of raw.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.startsWith('## ')) {
      currentCategory = trimmed.slice(3).trim()
    } else if (trimmed) {
      items.push({ name: trimmed, category: currentCategory })
    }
  }
  return items
}
