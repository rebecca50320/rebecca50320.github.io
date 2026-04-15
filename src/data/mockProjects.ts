import type { Project } from '../types/project'

export const mockProjects: Project[] = [
  {
    slug: 'project-1',
    title: 'Aria',
    tagline: 'Turns chaotic meeting notes into structured decisions—automatically.',
    problem:
      'PMs lose 2–3 hours every week manually processing meeting notes into action items. No one reads them anyway. Aria changes what getting-things-done looks like after a call.',
    decisions: [
      'Local transcription over cloud API — enterprise users had hard privacy requirements; cloud was a non-starter before we even started building',
      'Shipped summary-only in v1 — user research showed trust had to come before automation; action-item extraction moved to v2',
      'Designed for async review, not real-time — reduces anxiety during calls and doubled adoption vs. the live assistant prototype',
      'Plain-text + Notion export over custom UI — meeting users where they already work mattered more than a beautiful dashboard',
    ],
    github_url: 'https://github.com',
    demo_url: 'https://example.com',
    image: undefined,
    tech_stack: ['React', 'Whisper', 'GPT-4o', 'Supabase', 'Electron'],
    status: 'live',
    featured: true,
    body: `## Background

I built Aria after noticing that every team I worked with had the same problem: meetings happen, notes get taken, and then nothing changes. The notes live in a doc somewhere, unread.

## My Role

I led product and designed the core UX. I worked with one engineer and ran 12 user interviews over 3 weeks before writing a single line of product spec.

## What I Learned

The hardest part wasn't the AI. It was getting people to trust it enough to act on its summaries. We added confidence indicators and "why did Aria flag this?" explainers—small UX choices that made a measurable difference in adoption.`,
  },
  {
    slug: 'project-2',
    title: 'Lens',
    tagline: 'Stop drowning in support threads. Surface what actually matters.',
    problem:
      'PMs read hundreds of feedback threads manually to find patterns. Most signal gets buried under whoever shouts loudest. Lens surfaces unknown unknowns from your existing feedback.',
    decisions: [
      'Built clustering before search — search is powerful but you can only find what you already know to look for',
      'Kept AI confidence scores visible — hiding them felt cleaner in design reviews but eroded trust in usability testing',
      'Plain-text export over dashboard — decisions get made in Notion and Docs; we meet users there',
      'Free tier capped at 50 threads — enough to feel the value, not enough to replace a paid workflow',
    ],
    github_url: 'https://github.com',
    demo_url: 'https://example.com',
    image: undefined,
    tech_stack: ['Next.js', 'Claude API', 'Pinecone', 'Vercel', 'TypeScript'],
    status: 'in-progress',
    featured: true,
    body: `## Background

I built Lens after watching a PM friend spend an entire Friday afternoon reading through 400 Intercom threads trying to justify a roadmap decision. That was the problem.

## My Role

Solo PM and designer on this one. I partnered with an ML engineer for the clustering model. I owned the product strategy, user research, and UI design end to end.

## What I Learned

The biggest insight was that PMs don't want AI to make decisions for them—they want AI to make sure they're not missing anything. That reframing changed how we positioned every single feature.`,
  },
]
