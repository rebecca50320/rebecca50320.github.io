import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Project } from '../types/project'

// Each card gets a different organic corner treatment
const cardRadii = [
  '2rem 4rem 2rem 3rem',
  '4rem 2rem 3rem 2rem',
  '3rem 2rem 4rem 2rem',
  '2rem 3rem 2rem 4rem',
]

// Placeholder blob colors for cards without images
const blobColors = [
  { from: '#5D7052', to: '#8BA07A' },
  { from: '#C18C5D', to: '#D4A87A' },
]

interface ProjectCardProps {
  project: Project
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const radius = cardRadii[index % cardRadii.length]
  const blob = blobColors[index % blobColors.length]

  return (
    <motion.article
      className="h-full"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block group h-full"
        aria-label={`View ${project.title} project`}
      >
        <div
          className="overflow-hidden transition-all duration-500 group-hover:-translate-y-2 flex flex-col h-full"
          style={{
            borderRadius: radius,
            background: '#FEFEFA',
            border: '1px solid rgba(222, 216, 207, 0.5)',
            boxShadow: '0 4px 20px -2px rgba(93, 112, 82, 0.12)',
          }}
          onMouseEnter={e => {
            ;(e.currentTarget as HTMLDivElement).style.boxShadow =
              '0 20px 48px -10px rgba(93, 112, 82, 0.18)'
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLDivElement).style.boxShadow =
              '0 4px 20px -2px rgba(93, 112, 82, 0.12)'
          }}
        >
          {/* Visual area */}
          <div
            className="relative h-52 overflow-hidden flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${blob.from}22, ${blob.to}33)`,
            }}
          >
            {/* Project image or blob placeholder */}
            {project.image ? (
              <img
                src={`/images/${project.image}`}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div
                className="absolute opacity-30 transition-transform duration-700 group-hover:scale-110"
                style={{
                  width: 200,
                  height: 200,
                  background: `radial-gradient(circle, ${blob.from}, transparent)`,
                  borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
                  filter: 'blur(32px)',
                }}
              />
            )}
            {/* Status badge */}
            <div className="absolute top-4 right-4 z-10">
              <span
                className="px-3 py-1 rounded-full text-xs font-body font-semibold"
                style={
                  project.status === 'live'
                    ? {
                        background: 'rgba(93, 112, 82, 0.15)',
                        color: '#5D7052',
                        border: '1px solid rgba(93, 112, 82, 0.25)',
                      }
                    : {
                        background: 'rgba(193, 140, 93, 0.15)',
                        color: '#C18C5D',
                        border: '1px solid rgba(193, 140, 93, 0.25)',
                      }
                }
              >
                {project.status === 'live' ? '● Live' : '◐ In progress'}
              </span>
            </div>
            {/* Project number */}
            <span
              className="relative z-10 font-heading text-7xl font-bold opacity-10 select-none"
              style={{ color: blob.from }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Content */}
          <div className="p-7 flex flex-col flex-1">
            {/* Title */}
            <h3
              className="font-heading text-3xl font-bold mb-2 group-hover:text-primary transition-colors duration-300"
              style={{ color: '#2C2C24' }}
            >
              {project.title}
            </h3>

            {/* Tagline */}
            <p className="font-body text-sm mb-5 line-clamp-2" style={{ color: '#78786C', lineHeight: 1.6 }}>
              {project.tagline}
            </p>

            {/* Problem excerpt */}
            <div
              className="mb-5 pl-4 py-0.5"
              style={{ borderLeft: '2px solid rgba(93, 112, 82, 0.3)' }}
            >
              <p className="font-body text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#5D7052' }}>
                The problem
              </p>
              <p className="font-body text-sm line-clamp-3" style={{ color: '#4A4A40', lineHeight: 1.6 }}>
                {project.problem}
              </p>
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech_stack.map(tech => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full text-xs font-body"
                  style={{
                    background: '#F0EBE5',
                    color: '#78786C',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-auto flex items-center gap-1.5 font-body text-sm font-semibold" style={{ color: '#5D7052' }}>
              View project
              <motion.span
                className="inline-block"
                animate={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
