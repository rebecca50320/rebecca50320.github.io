import { motion } from 'framer-motion'
import Blob from './Blob'
import { getHeroContent } from '../hooks/useContent'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const content = getHeroContent()
  const photoSrc = content.photo ? `/images/${content.photo}` : null

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 lg:px-16"
      style={{ paddingTop: '7rem', paddingBottom: '5rem' }}
    >
      {/* Background blobs */}
      <Blob color="#5D7052" size={600} top="-80px" right="-100px" shapeIndex={0} opacity={0.13} />
      <Blob color="#C18C5D" size={420} bottom="60px" left="-80px" shapeIndex={1} opacity={0.12} />
      <Blob color="#E6DCCD" size={300} top="30%" left="55%" shapeIndex={2} opacity={0.25} blur={60} />

      {/* Two-column layout */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-col lg:flex-row lg:items-center lg:gap-10">

        {/* ── Left: Text ── */}
        <div className="flex-1 min-w-0">
          {/* Name */}
          <motion.h1
            className="font-heading leading-[0.88] tracking-tight mb-8"
            style={{
              fontSize: 'clamp(4.5rem, 11vw, 9rem)',
              color: '#2C2C24',
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            Rebecca
            <br />
            <em style={{ fontStyle: 'italic', color: '#5D7052', fontWeight: 700 }}>
              Chen.
            </em>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.3)}
            className="font-body text-xl lg:text-2xl max-w-xl mb-4"
            style={{ color: '#4A4A40', lineHeight: 1.5 }}
          >
            {content.tagline}
          </motion.p>

          {/* Bio */}
          <motion.p
            {...fadeUp(0.42)}
            className="font-body text-base max-w-md mb-10"
            style={{ color: '#78786C', lineHeight: 1.75 }}
            // render inline markdown italics from bio field
            dangerouslySetInnerHTML={{
              __html: content.bio.replace(/\*(.*?)\*/g, '<em>$1</em>'),
            }}
          />

          {/* CTAs */}
          <motion.div {...fadeUp(0.54)} className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-sm text-primary-foreground bg-primary hover:scale-105 active:scale-95 transition-transform duration-200 shadow-soft"
            >
              {content.cta_primary}
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-sm hover:scale-105 active:scale-95 transition-all duration-200"
              style={{ border: '2px solid #C18C5D', color: '#C18C5D' }}
            >
              {content.cta_secondary}
            </a>
          </motion.div>
        </div>

        {/* ── Right: Photo ── */}
        {photoSrc && (
          <motion.div
            className="hidden lg:flex flex-shrink-0 items-center justify-center"
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          >
            {/* Outer glow blob */}
            <div
              className="absolute"
              style={{
                width: 380,
                height: 440,
                background: 'radial-gradient(ellipse, rgba(93,112,82,0.15), transparent 70%)',
                borderRadius: '60% 40% 55% 45% / 50% 55% 45% 50%',
                filter: 'blur(24px)',
                transform: 'translate(8px, 12px)',
              }}
            />
            {/* Photo frame */}
            <div
              style={{
                width: 340,
                height: 400,
                borderRadius: '60% 40% 55% 45% / 50% 55% 45% 50%',
                overflow: 'hidden',
                boxShadow: '0 24px 60px -12px rgba(93, 112, 82, 0.28), 0 0 0 6px rgba(253,252,248,0.8)',
                position: 'relative',
              }}
            >
              <img
                src={photoSrc}
                alt="Rebecca Chen"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
      >
        <span className="font-body text-xs tracking-widest uppercase" style={{ color: '#78786C' }}>
          scroll
        </span>
        <motion.div
          className="w-px h-8 bg-border"
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
