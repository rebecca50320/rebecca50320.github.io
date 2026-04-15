import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // On detail pages, prefix anchors with / to go home first
  const href = (anchor: string) => isHome ? anchor : `/${anchor}`

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <motion.header
      className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className="flex items-center justify-between gap-8 px-5 py-2.5 rounded-full transition-shadow duration-500"
        style={{
          background: 'rgba(253, 252, 248, 0.88)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(222, 216, 207, 0.65)',
          boxShadow: scrolled
            ? '0 6px 28px -4px rgba(93, 112, 82, 0.18)'
            : '0 2px 12px -4px rgba(93, 112, 82, 0.08)',
        }}
      >
        {/* Logo mark */}
        <a href="/" aria-label="Home">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="font-heading font-bold text-primary-foreground text-xs leading-none select-none">
              RC
            </span>
          </div>
        </a>

        {/* Links */}
        <div className="flex items-center gap-5">
          <a
            href={href('#work')}
            className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Projects
          </a>
          <a
            href={href('#experience')}
            className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            About Me
          </a>
          <a
            href={href('#contact')}
            className="text-sm font-body font-semibold px-5 py-1.5 rounded-full bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-transform duration-200 shadow-soft"
          >
            Contact
          </a>
        </div>
      </nav>
    </motion.header>
  )
}
