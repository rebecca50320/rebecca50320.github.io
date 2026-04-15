import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import type { ExperienceEntry, SkillItem } from '../hooks/useContent'

// ── Work timeline entry ────────────────────────────────────────
function WorkEntry({ entry, index }: { entry: ExperienceEntry; index: number }) {
  return (
    <motion.div
      className="flex gap-5"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        <div
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: '#5D7052', boxShadow: '0 0 0 3px rgba(93,112,82,0.15)' }}
        />
        <div className="w-px flex-1 mt-1.5" style={{ background: 'rgba(222,216,207,0.8)', minHeight: '3rem' }} />
      </div>

      {/* Content */}
      <div className="pb-8">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-xs font-body font-semibold mb-2"
          style={{ background: 'rgba(93,112,82,0.1)', color: '#5D7052' }}
        >
          {entry.period}
        </span>
        <h3 className="font-heading text-xl font-bold leading-tight mb-0.5" style={{ color: '#2C2C24' }}>
          {entry.company}
        </h3>
        <p className="font-body text-sm font-semibold mb-3" style={{ color: '#78786C' }}>
          {entry.role}
        </p>
        {entry.highlight && (
          <div className="font-body text-sm" style={{ color: '#4A4A40', lineHeight: 1.75 }}>
            <ReactMarkdown
              components={{
                p: ({ children }) => <p>{children}</p>,
                em: ({ children }) => <em style={{ color: '#5D7052', fontStyle: 'italic' }}>{children}</em>,
              }}
            >
              {entry.highlight}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// ── Education card ─────────────────────────────────────────────
function EduCard({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const logoSrc = entry.logo ? `/images/logos/${entry.logo}` : null

  return (
    <motion.div
      className="flex items-center gap-4 p-5 rounded-3xl"
      style={{
        background: '#FEFEFA',
        border: '1px solid rgba(222,216,207,0.5)',
        boxShadow: '0 4px 16px -4px rgba(93,112,82,0.1)',
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      {/* Logo */}
      <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
        {logoSrc ? (
          <img src={logoSrc} alt={entry.company_short} className="w-full h-full object-contain" style={{ mixBlendMode: 'multiply' }} />
        ) : (
          <span className="font-heading font-bold text-base" style={{ color: '#C18C5D' }}>
            {entry.company_short.slice(0, 3)}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0">
        <p className="font-heading text-base font-bold leading-tight" style={{ color: '#2C2C24' }}>
          {entry.company}
        </p>
        <p className="font-body text-xs mt-0.5" style={{ color: '#78786C' }}>
          {entry.role}
        </p>
        <p className="font-body text-xs mt-0.5" style={{ color: '#C18C5D' }}>
          {entry.period}
        </p>
      </div>
    </motion.div>
  )
}

// ── Skills cloud ───────────────────────────────────────────────
const chipRadii = ['999px', '12px 24px 12px 24px', '24px 12px 24px 12px', '999px', '16px 24px 16px 24px', '999px']

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Skills: { bg: 'rgba(93,112,82,0.12)',  text: '#3A5230', border: 'rgba(93,112,82,0.35)' },
  Tools:  { bg: 'rgba(155,185,135,0.18)', text: '#607B52', border: 'rgba(140,170,115,0.4)' },
}
const fallbackColor = { bg: 'rgba(120,120,108,0.08)', text: '#78786C', border: 'rgba(120,120,108,0.18)' }

function SkillChip({ item, index }: { item: SkillItem; index: number }) {
  const color = categoryColors[item.category] ?? fallbackColor
  return (
    <motion.span
      className="inline-block px-3 py-1.5 text-xs font-body font-semibold"
      style={{
        background: color.bg,
        color: color.text,
        border: `1px solid ${color.border}`,
        borderRadius: chipRadii[index % chipRadii.length],
      }}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
    >
      {item.name}
    </motion.span>
  )
}

// ── Main section ───────────────────────────────────────────────
interface ExperienceSectionProps {
  entries: ExperienceEntry[]
  skills: SkillItem[]
}

export default function ExperienceSection({ entries, skills }: ExperienceSectionProps) {
  const workEntries = entries.filter(e => e.type === 'work')
  const eduEntries = entries.filter(e => e.type === 'education')

  return (
    <section
      id="experience"
      className="relative px-6 lg:px-16 py-32"
      style={{ background: 'rgba(240,235,229,0.3)' }}
    >
      {/* Section header */}
      <div className="max-w-5xl mx-auto mb-14">
        <motion.p
          className="font-body text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: '#C18C5D' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Background
        </motion.p>
        <motion.h2
          className="font-heading text-5xl lg:text-6xl font-bold"
          style={{ color: '#2C2C24' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Where I've been.
        </motion.h2>
      </div>

      {/* Two-column layout */}
      <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16">

        {/* ── Left: Work Experience ── */}
        <div>
          <motion.p
            className="font-body text-xs font-semibold uppercase tracking-widest mb-8"
            style={{ color: '#5D7052' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Work Experience
          </motion.p>
          <div>
            {workEntries.map((entry, i) => (
              <WorkEntry key={entry.slug} entry={entry} index={i} />
            ))}
          </div>
        </div>

        {/* ── Right: Education + Skills ── */}
        <div className="space-y-10">

          {/* Education */}
          <div>
            <motion.p
              className="font-body text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: '#C18C5D' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Education
            </motion.p>
            <div className="space-y-3">
              {eduEntries.map((entry, i) => (
                <EduCard key={entry.slug} entry={entry} index={i} />
              ))}
            </div>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <motion.p
                className="font-body text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: '#78786C' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Skills & Tools
              </motion.p>
              <div className="flex flex-wrap gap-2">
                {skills.map((item, i) => (
                  <SkillChip key={item.name + item.category} item={item} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
