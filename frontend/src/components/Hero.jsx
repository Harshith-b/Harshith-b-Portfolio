import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react'

export default function Hero({ profile }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Gentle wind-tunnel parallax on the floating portrait
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 18])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-white aero-grid pt-28 pb-16 md:pt-32 md:pb-20 overflow-x-clip flex flex-col justify-between"
    >
      {/* Radial clean white halo behind content so grid gently melts out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 68% 46%, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT: Editorial Typography */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Telemetry Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex flex-wrap items-center gap-3 mb-7"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#0c0d10]">
                <span className="w-4 h-[1.5px] bg-[#E10600]" />
                {profile.status_code}
              </span>
              <span className="text-black/15 font-mono text-[10px]">|</span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#666d7a]">
                {profile.coordinates}
              </span>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(2.85rem,6vw,5.4rem)] text-[#0c0d10]"
            >
              Harshith B
              <span className="block mt-2 text-[clamp(1.6rem,3.3vw,3rem)] leading-[1.08] font-normal text-[#0c0d10]/88 tracking-[-0.025em]">
                Engineering{' '}
                <span className="font-serif italic text-[1.12em] text-[#E10600] font-normal">
                  intelligent
                </span>{' '}
                systems
                <br className="hidden sm:block" /> with motorsport precision.
              </span>
            </motion.h1>

            {/* Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#4b5260]"
            >
              <span>{profile.role_primary}</span>
              <span className="w-1 h-1 rounded-full bg-[#E10600]" />
              <span>{profile.role_secondary}</span>
              <span className="w-1 h-1 rounded-full bg-black/25" />
              <span>{profile.location}</span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-6 max-w-xl text-[15.5px] leading-[1.7] text-[#4b5260]"
            >
              {profile.bio}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0c0d10] text-white font-mono text-[11px] tracking-[0.16em] uppercase hover:bg-[#E10600] transition-colors duration-250"
              >
                Explore Sectors
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#pitwall"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-black/15 text-[#0c0d10] font-mono text-[11px] tracking-[0.16em] uppercase hover:border-[#0c0d10] transition-colors"
              >
                Ask AI Pit Wall
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-3 py-2 font-mono text-[11px] tracking-[0.06em] text-[#4b5260] hover:text-[#E10600] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                {profile.email}
              </a>
            </motion.div>

            {/* Social Strip (GitHub & LinkedIn only — NO phone number) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-6 text-[12px] font-mono text-[#666d7a]"
            >
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[#0c0d10] transition-colors"
              >
                github.com/Harshith-b
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[#0c0d10] transition-colors"
              >
                linkedin/in/harshith-b
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Seamless 4-Side Faded Portrait — NO BOX, NO BORDER */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center relative">
            <div className="relative w-full max-w-[430px] aspect-[4/5] flex items-center justify-center">
              {/* Ultra-subtle wind-tunnel circular telemetry arcs behind portrait */}
              <motion.svg
                style={{ rotate: ringRotate }}
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-[-6%] w-[112%] h-[112%] opacity-60"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#0c0d10"
                  strokeOpacity="0.06"
                  strokeWidth="0.75"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="142"
                  fill="none"
                  stroke="#E10600"
                  strokeOpacity="0.16"
                  strokeWidth="0.85"
                  strokeDasharray="68 240"
                  strokeLinecap="round"
                />
                <line x1="20" y1="200" x2="42" y2="200" stroke="#0c0d10" strokeOpacity="0.12" strokeWidth="0.75" />
                <line x1="358" y1="200" x2="380" y2="200" stroke="#0c0d10" strokeOpacity="0.12" strokeWidth="0.75" />
              </motion.svg>

              {/* The seamless 4-side feathered portrait itself — literally zero container box */}
              <motion.div
                style={{ y: portraitY, scale: portraitScale }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full select-none pointer-events-none"
              >
                <img
                  src={profile.portrait}
                  alt="Harshith B — AI Engineer & Software Developer"
                  className="w-full h-full object-contain object-top portrait-four-side-fade"
                />
                {/* Extra soft radial pure-white rim kiss ensuring absolute zero edge seam on any display */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to bottom, #ffffff 0%, transparent 11%, transparent 72%, #ffffff 98%), linear-gradient(to right, #ffffff 0%, transparent 13%, transparent 87%, #ffffff 100%)',
                  }}
                />
              </motion.div>

              {/* Minimal typographic callouts floating delicately in pure white space */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="hidden sm:flex flex-col items-start absolute -left-4 bottom-20 pointer-events-none"
              >
                <span className="font-mono text-[9px] tracking-[0.22em] text-[#E10600]">01 // FOCUS</span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#0c0d10]/75 mt-0.5">
                  GEN-AI · RAG · MCP
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.62 }}
                className="hidden sm:flex flex-col items-end absolute -right-2 top-20 pointer-events-none"
              >
                <span className="font-mono text-[9px] tracking-[0.22em] text-black/40">02 // PASSION</span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#0c0d10]/75 mt-0.5">
                  F1 · MOTOGP · KART
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry KPI Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-10 mt-12">
        <div className="border-t border-black/[0.08] pt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {profile.telemetry_stats.map((stat, idx) => (
            <motion.div
              key={stat.code}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 + idx * 0.06 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9.5px] tracking-[0.2em] text-[#666d7a]">
                  {stat.label}
                </span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-black/25">
                  {stat.code}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-[#0c0d10]">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#E10600]">
                  {stat.unit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimal running ticker echoing F1/MotoGP timing strip */}
        <div className="mt-8 border-y border-black/[0.05] py-2.5 overflow-hidden select-none">
          <div className="ticker-track font-mono text-[10px] tracking-[0.24em] uppercase text-[#666d7a]">
            {[...Array(2)].map((_, copyIdx) => (
              <div key={copyIdx} className="flex items-center gap-8 pr-8">
                <span>Python · FastAPI · Django</span>
                <span className="text-[#E10600]">◆</span>
                <span>Multimodal RAG &amp; pgvector</span>
                <span className="text-[#E10600]">◆</span>
                <span>LangChain · LangGraph · MCP</span>
                <span className="text-[#E10600]">◆</span>
                <span>RapidOCR &amp; Playwright RPA</span>
                <span className="text-[#E10600]">◆</span>
                <span>Go-Karting · Bike Riding</span>
                <span className="text-[#E10600]">◆</span>
                <span>Formula 1 &amp; MotoGP Telemetry</span>
                <span className="text-[#E10600]">◆</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
