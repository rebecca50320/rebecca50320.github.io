import { motion } from 'framer-motion'
import Blob from './Blob'
import { getContactContent } from '../hooks/useContent'

export default function ContactSection() {
  const { email, linkedin } = getContactContent()
  return (
    <section
      id="contact"
      className="relative px-6 lg:px-16 py-32 overflow-hidden"
    >
      <Blob color="#5D7052" size={500} top="-100px" right="-60px" shapeIndex={3} opacity={0.1} />
      <Blob color="#C18C5D" size={350} bottom="-60px" left="-40px" shapeIndex={0} opacity={0.1} />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          className="font-body text-xs font-semibold uppercase tracking-widest mb-4"
          style={{ color: '#5D7052' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let's talk
        </motion.p>

        <motion.h2
          className="font-heading text-5xl lg:text-6xl font-bold mb-6"
          style={{ color: '#2C2C24', lineHeight: 1.1 }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Let's build products with warmth.
          <br />
          <em style={{ color: '#C18C5D', fontStyle: 'italic' }}>Make a better world.</em>
        </motion.h2>

        <motion.p
          className="font-body text-base mb-10 max-w-md mx-auto"
          style={{ color: '#78786C', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Whether you're hiring, collaborating, or just want to talk AI product—I'd love to hear from you.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-sm text-primary-foreground bg-primary hover:scale-105 active:scale-95 transition-transform duration-200 shadow-soft"
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send an email
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-body font-semibold text-sm hover:scale-105 active:scale-95 transition-transform duration-200"
            style={{
              border: '2px solid #C18C5D',
              color: '#C18C5D',
            }}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.p
        className="relative z-10 text-center mt-24 font-body text-xs"
        style={{ color: '#DED8CF' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        Rebecca Chen · {new Date().getFullYear()}
      </motion.p>
    </section>
  )
}
