import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import type { Project } from '../types/project'

interface ProjectsSectionProps {
  projects: Project[]
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="work"
      className="relative px-6 lg:px-16 py-32 overflow-hidden"
      style={{ background: 'rgba(240, 235, 229, 0.3)' }}
    >
      {/* Section header */}
      <div className="max-w-5xl mx-auto mb-16">
        <motion.p
          className="font-body text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: '#5D7052' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Selected work
        </motion.p>
        <motion.h2
          className="font-heading text-5xl lg:text-6xl font-bold"
          style={{ color: '#2C2C24' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Things I've built.
        </motion.h2>
        <motion.p
          className="font-body text-base mt-4 max-w-lg"
          style={{ color: '#78786C', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
        >
          Vibe-coded with intention. Each project started with a real problem
          and a clear point of view on how to solve it.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}

        {/* "More coming" placeholder card */}
        <motion.div
          className="md:col-span-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <div
            className="flex items-center justify-center py-12 px-8"
            style={{
              borderRadius: '2rem',
              border: '2px dashed rgba(222, 216, 207, 0.8)',
              background: 'rgba(253, 252, 248, 0.5)',
            }}
          >
            <p className="font-body text-sm" style={{ color: '#78786C' }}>
              More projects on the way —{' '}
              <a href="#contact" className="underline underline-offset-2 hover:text-foreground transition-colors" style={{ color: '#C18C5D' }}>
                reach out to see what I'm working on
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
