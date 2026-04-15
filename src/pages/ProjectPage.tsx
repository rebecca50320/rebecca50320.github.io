import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import Nav from '../components/Nav'
import Blob from '../components/Blob'
import { useProjects } from '../hooks/useProjects'

// ── Shared markdown components ─────────────────────────────────
const mdComponents = {
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="mb-4 font-body text-base" style={{ color: '#4A4A40', lineHeight: 1.8 }}>{children}</p>
  ),
  img: ({ src, alt }: { src?: string; alt?: string }) => {
    const resolved = src && !src.startsWith('http') && !src.startsWith('/')
      ? `/images/${src}` : src
    return (
      <img src={resolved} alt={alt ?? ''} className="w-full my-6"
        style={{ borderRadius: '1.5rem', boxShadow: '0 8px 32px -8px rgba(93,112,82,0.2)' }} />
    )
  },
  li: ({ children }: { children?: React.ReactNode }) => (
    <li className="mb-2 ml-5 font-body text-base" style={{ listStyleType: 'disc', color: '#4A4A40' }}>{children}</li>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="list-decimal ml-5 space-y-3 mb-4">{children}</ol>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="space-y-2 mb-4">{children}</ul>
  ),
}

// ── Feedback chat bubbles ───────────────────────────────────────
function FeedbackBubbles({ items }: { items: string[] }) {
  return (
    <div className="mt-2">
      {items.map((item, i) => {
        const isRight = i % 2 === 1
        return (
          <div key={i} className={`flex items-end gap-3 mb-12 ${isRight ? 'flex-row-reverse' : ''}`}>
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs"
              style={{
                background: isRight ? 'rgba(193,140,93,0.15)' : 'rgba(93,112,82,0.12)',
                color: isRight ? '#C18C5D' : '#5D7052',
              }}>
              {isRight ? '✦' : '♡'}
            </div>
            <div className="font-body text-sm px-4 py-3"
              style={{
                maxWidth: '78%',
                background: isRight ? 'rgba(193,140,93,0.08)' : 'rgba(93,112,82,0.07)',
                color: '#4A4A40',
                lineHeight: 1.65,
                borderRadius: isRight ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                border: isRight ? '1px solid rgba(193,140,93,0.2)' : '1px solid rgba(93,112,82,0.15)',
              }}>
              {item}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Product backlog memo ────────────────────────────────────────
function MemoNote({ items }: { items: string[] }) {
  return (
    <div className="relative mt-2" style={{ transform: 'rotate(-0.6deg)' }}>
      {/* Binding strip */}
      <div className="h-5 rounded-t-2xl flex items-center px-3 gap-2"
        style={{ background: '#C18C5D' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-3 h-3 rounded-full" style={{ background: 'rgba(255,255,255,0.5)' }} />
        ))}
      </div>
      {/* Paper body with ruled lines */}
      <div className="px-6 py-4 rounded-b-2xl"
        style={{
          background: '#FEFAF2',
          backgroundImage: `repeating-linear-gradient(
            transparent, transparent 31px,
            rgba(93,112,82,0.1) 31px, rgba(93,112,82,0.1) 32px
          )`,
          lineHeight: '32px',
          boxShadow: '4px 6px 20px -4px rgba(93,112,82,0.2), 2px 2px 0 rgba(193,140,93,0.15)',
        }}>
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2.5" style={{ minHeight: '32px' }}>
            <span className="text-base flex-shrink-0 mt-0.5" style={{ color: '#C18C5D' }}>○</span>
            <span
              className="font-body text-base font-semibold"
              style={{ color: '#4A4A40', lineHeight: '32px' }}
              dangerouslySetInnerHTML={{
                __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
              }}
            />
          </div>
        ))}
        {/* Blank ruled lines for visual effect */}
        {[...Array(2)].map((_, i) => (
          <div key={`blank-${i}`} style={{ minHeight: '32px' }} />
        ))}
      </div>
      {/* Corner fold */}
      <div className="absolute bottom-0 right-0 w-0 h-0"
        style={{
          borderStyle: 'solid',
          borderWidth: '0 0 22px 22px',
          borderColor: `transparent transparent #F0EBE5 transparent`,
          filter: 'drop-shadow(-1px -1px 2px rgba(0,0,0,0.08))',
        }} />
    </div>
  )
}

// ── Section-aware body renderer ─────────────────────────────────
function renderBody(rawBody: string, _colors: { accent: string }) {
  const body = rawBody.replace(/<!--[\s\S]*?-->/g, '').trim()
  // Split into sections at each ## heading
  const chunks = body.split(/(?=^## )/m).filter(s => s.trim())

  return chunks.map((chunk, idx) => {
    const headingMatch = chunk.match(/^## (.+?)\n/)
    const heading = headingMatch?.[1]?.trim() ?? ''
    const content = headingMatch ? chunk.slice(headingMatch[0].length).trim() : chunk

    // Parse list items from content (- item or 1. item)
    const listItems = content
      .split(/\n(?:\d+\.\s+|[-*]\s+)/)
      .map(s => s.replace(/^(\d+\.\s+|[-*]\s+)/, '').trim())
      .filter(Boolean)

    const isFeedback = heading.toLowerCase().includes('feedback')
    const isBacklog  = heading.toLowerCase().includes('backlog')

    return (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: idx * 0.05 }}
      >
        {heading && (
          <h2 className="font-heading text-2xl font-bold mt-10 mb-4" style={{ color: '#2C2C24' }}>
            {heading}
          </h2>
        )}
        {isFeedback && <FeedbackBubbles items={listItems} />}
        {isBacklog  && <MemoNote items={listItems} />}
        {!isFeedback && !isBacklog && (
          <ReactMarkdown components={mdComponents}>{content}</ReactMarkdown>
        )}
      </motion.div>
    )
  })
}

const blobColors = [
  { accent: '#5D7052', light: '#8BA07A' },
  { accent: '#C18C5D', light: '#D4A87A' },
]

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const projects = useProjects().filter(p => p.title.trim() !== '')
  const index = projects.findIndex(p => p.slug === slug)
  const project = projects[index]

  if (!project) return <Navigate to="/" replace />

  const colors = blobColors[index % blobColors.length]
  const nextProject = projects[(index + 1) % projects.length]

  return (
    <>
      <Nav />
      <main className="min-h-screen" style={{ background: '#FDFCF8' }}>
        {/* Hero header */}
        <section
          className="relative overflow-hidden px-6 lg:px-16 pt-36 pb-20"
          style={{ background: `${colors.accent}0D` }}
        >
          <Blob color={colors.accent} size={500} top="-100px" right="-80px" shapeIndex={0} opacity={0.12} />
          <Blob color={colors.light} size={300} bottom="-40px" left="20%" shapeIndex={2} opacity={0.1} blur={60} />

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Back link */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 font-body text-sm transition-colors duration-200 hover:text-foreground"
                style={{ color: '#78786C' }}
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                Back to work
              </Link>
            </motion.div>

            {/* Status + tech */}
            <motion.div
              className="flex flex-wrap items-center gap-3 mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="px-3 py-1 rounded-full text-xs font-body font-semibold"
                style={
                  project.status === 'live'
                    ? { background: 'rgba(93, 112, 82, 0.15)', color: '#5D7052', border: '1px solid rgba(93, 112, 82, 0.25)' }
                    : { background: 'rgba(193, 140, 93, 0.15)', color: '#C18C5D', border: '1px solid rgba(193, 140, 93, 0.25)' }
                }
              >
                {project.status === 'live' ? '● Live' : '◐ In progress'}
              </span>
              {project.tech_stack.map(tech => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-body"
                  style={{ background: '#F0EBE5', color: '#78786C' }}
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Title */}
            <motion.h1
              className="font-heading text-6xl lg:text-8xl font-bold mb-5 leading-none"
              style={{ color: '#2C2C24' }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              {project.title}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="font-body text-xl lg:text-2xl max-w-2xl"
              style={{ color: '#4A4A40', lineHeight: 1.5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              {project.tagline}
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <section className="px-6 lg:px-16 py-20">
          <div className="max-w-2xl mx-auto space-y-16">

            {/* The Problem */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-body text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: colors.accent }}>
                The Problem
              </p>
              <div
                className="px-7 py-6 rounded-3xl"
                style={{
                  background: `linear-gradient(135deg, rgba(93,112,82,0.12), rgba(93,112,82,0.06))`,
                  borderLeft: `4px solid ${colors.accent}`,
                }}
              >
                <p
                  className="font-heading text-2xl lg:text-3xl font-bold"
                  style={{ color: '#3A5230', lineHeight: 1.45 }}
                >
                  {project.problem}
                </p>
              </div>
            </motion.div>

            {/* PM Decisions — only shown if frontmatter decisions[] is populated */}
            {project.decisions.filter(d => d.trim()).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-body text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: colors.accent }}>
                My Decisions
              </p>
              <ol className="space-y-5">
                {project.decisions.filter(d => d.trim()).map((decision, i) => (
                  <motion.li
                    key={i}
                    className="flex gap-4"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-heading font-bold text-xs mt-0.5"
                      style={{ background: `${colors.accent}1A`, color: colors.accent }}
                    >
                      {i + 1}
                    </span>
                    <p className="font-body text-base" style={{ color: '#4A4A40', lineHeight: 1.7 }}>
                      {decision}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </motion.div>
            )}

            {/* Long-form markdown body — split by ## sections */}
            {project.body && renderBody(project.body, colors)}

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-body font-semibold text-sm text-primary-foreground bg-primary hover:scale-105 active:scale-95 transition-transform duration-200 shadow-soft"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
              </a>
              {project.demo_url?.startsWith('http') && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-body font-semibold text-sm hover:scale-105 active:scale-95 transition-transform duration-200"
                  style={{ border: `2px solid ${colors.accent}`, color: colors.accent }}
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live demo
                </a>
              )}
            </motion.div>
          </div>
        </section>

        {/* Next project */}
        {nextProject && (
          <section
            className="px-6 lg:px-16 py-16"
            style={{ background: 'rgba(240, 235, 229, 0.4)' }}
          >
            <div className="max-w-2xl mx-auto">
              <p className="font-body text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#78786C' }}>
                Next project
              </p>
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-3 font-heading text-3xl font-bold hover:text-primary transition-colors duration-300"
                style={{ color: '#2C2C24' }}
              >
                {nextProject.title}
                <span className="inline-block group-hover:translate-x-2 transition-transform duration-300">→</span>
              </Link>
            </div>
          </section>
        )}
      </main>
    </>
  )
}
