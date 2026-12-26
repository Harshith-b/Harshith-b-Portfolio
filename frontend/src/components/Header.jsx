import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'

const NAV_ITEMS = [
  { id: 'projects', label: 'Sectors', code: '01' },
  { id: 'experience', label: 'Career', code: '02' },
  { id: 'specs', label: 'Specs', code: '03' },
  { id: 'paddock', label: 'Paddock', code: '04' },
  { id: 'contact', label: 'Comms', code: '05' },
]

export default function Header({ profile, activeSection, apiConnected }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/88 backdrop-blur-xl border-b border-black/[0.06] py-3'
          : 'bg-white/50 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4">
        {/* Brand mark styled like a minimalist chassis plate */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Harshith B home"
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="telemetry-dot absolute inline-flex h-full w-full rounded-full bg-[#E10600]/45" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E10600]" />
          </span>
          <span className="font-mono text-xs tracking-[0.22em] font-semibold text-[#0c0d10]">
            {profile.handle}
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-black/15" />
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.18em] text-[#666d7a]">
            {apiConnected ? 'API · LIVE' : 'BLR · 2026'}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-[#0c0d10]' : 'text-[#666d7a] hover:text-[#0c0d10]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-black/[0.045] border border-black/[0.06]"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className={`text-[9px] ${isActive ? 'text-[#E10600]' : 'text-black/25'}`}>
                    {item.code}
                  </span>
                  {item.label}
                </span>
              </a>
            )
          })}
        </nav>

        {/* Quick external links */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={profile.github_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#4b5260] hover:text-[#0c0d10] transition-colors"
          >
            GitHub
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0c0d10] text-white font-mono text-[11px] tracking-[0.12em] uppercase hover:bg-[#E10600] transition-colors duration-250"
          >
            Email Me
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-full border border-black/10 text-[#0c0d10]"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Hairline lap progress bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E10600] origin-left"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-black/[0.08] px-6 py-5"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-2 border-b border-black/[0.05] font-mono text-xs tracking-[0.16em] uppercase text-[#0c0d10]"
                >
                  <span>{item.label}</span>
                  <span className="text-[#E10600]">{item.code}</span>
                </a>
              ))}
              <div className="pt-2 flex items-center gap-4 font-mono text-xs">
                <a href={profile.github_url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  GitHub
                </a>
                <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
                <a href={`mailto:${profile.email}`} className="text-[#E10600] font-medium">
                  Gmail
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
