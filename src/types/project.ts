export interface Project {
  slug: string
  title: string
  tagline: string
  problem: string
  decisions: string[]
  github_url: string
  demo_url?: string
  image?: string
  tech_stack: string[]
  status: 'live' | 'in-progress'
  featured: boolean
  body: string // markdown body content
}
