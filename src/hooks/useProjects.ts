import { useMemo } from 'react'
import type { Project } from '../types/project'

// Import all markdown files as raw strings
const modules = import.meta.glob('../projects/*.md', { query: '?raw', import: 'default', eager: true })

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!fmMatch) return { data: {}, content: raw }

  const yamlStr = fmMatch[1]
  const content = fmMatch[2].trim()

  // Simple YAML parser for our known fields
  const data: Record<string, unknown> = {}
  const lines = yamlStr.split('\n')
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const keyMatch = line.match(/^(\w[\w_-]*):\s*(.*)$/)
    if (!keyMatch) { i++; continue }

    const key = keyMatch[1]
    const val = keyMatch[2].trim()

    if (val === '' || val === null) {
      // Check if next lines are array items
      const arr: string[] = []
      i++
      while (i < lines.length && lines[i].match(/^\s+-\s+/)) {
        arr.push(lines[i].replace(/^\s+-\s+"?|"?$/g, '').trim().replace(/^"|"$/g, ''))
        i++
      }
      data[key] = arr
      continue
    } else if (val.startsWith('[')) {
      // Inline array
      const arr = val.slice(1, -1).split(',').map(s => s.trim().replace(/^"|"$/g, ''))
      data[key] = arr
    } else {
      data[key] = val.replace(/^"|"$/g, '')
    }
    i++
  }

  return { data, content }
}

export function useProjects(): Project[] {
  return useMemo(() => {
    return Object.entries(modules)
      .map(([path, raw]) => {
        const slug = path.replace('../projects/', '').replace('.md', '')
        const { data, content } = parseFrontmatter(raw as string)

        return {
          slug,
          title: (data.title as string) || '',
          tagline: (data.tagline as string) || '',
          problem: (data.problem as string) || '',
          decisions: (data.decisions as string[]) || [],
          github_url: (data.github_url as string) || '',
          demo_url: (data.demo_url as string) || undefined,
          image: (data.image as string) || undefined,
          tech_stack: (data.tech_stack as string[]) || [],
          status: ((data.status as string) || 'live') as 'live' | 'in-progress',
          featured: data.featured === 'true' || data.featured === true,
          body: content,
        } satisfies Project
      })
      .filter(p => p.featured)
      .sort((a, b) => a.slug.localeCompare(b.slug))
  }, [])
}
