import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Cpu, Layers } from 'lucide-react'

export default function Projects({ projects }) {
  const [expandedId, setExpandedId] = useState(projects[0]?.id ?? null)

  return (
    <section id="projects" className="relative bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-3">
              <span className="w-5 h-[1.5px] bg-[#E10600]" />
              01 // FLAGSHIP SECTORS
            </div>
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium tracking-[-0.035em] leading-[1.04] text-[#0c0d10]">
              Built to handle real{' '}
              <span className="font-serif italic text-[1.12em] font-normal text-[#0c0d10]/80">
                throughput.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-[1.65] text-[#4b5260]">
            Each build is engineered like a track sector — measurable scale, fault-tolerant pipelines,
            clean API contracts, and observable execution. Select any sector to inspect its system architecture.
          </p>
        </div>

        {/* Sector Rows */}
        <div className="divide-y divide-black/[0.08]">
          {projects.map((project, index) => {
            const isOpen = expandedId === project.id
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="group py-8 md:py-10 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : project.id)}
                  className="w-full text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="grid lg:grid-cols-12 gap-6 items-start">
                    {/* Sector Badge */}
                    <div className="lg:col-span-2 flex items-center gap-3">
                      <span
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full font-mono text-xs font-semibold tracking-[0.08em] transition-all duration-300"
                        style={{
                          backgroundColor: isOpen ? project.accent : 'rgba(12,13,16,0.04)',
                          color: isOpen ? '#ffffff' : '#0c0d10',
                        }}
                      >
                        {project.sector}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#666d7a]">
                          {project.year}
                        </span>
                        <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#0c0d10]/65">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Title + Subtitle */}
                    <div className="lg:col-span-6">
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a] mb-1.5">
                        {project.sector_name}
                      </p>
                      <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[-0.025em] text-[#0c0d10] group-hover:text-[#E10600] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4b5260] max-w-xl">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Top Metric Preview + Toggle */}
                    <div className="lg:col-span-4 flex lg:justify-end items-center gap-5 pt-1">
                      <div className="hidden sm:grid grid-cols-2 gap-x-6 gap-y-2 text-left">
                        {project.metrics.slice(0, 2).map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#666d7a]">
                              {m.label}
                            </div>
                            <div className="font-mono text-[11px] font-medium text-[#0c0d10]">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'border-[#E10600] bg-[#E10600] text-white rotate-180'
                            : 'border-black/15 text-[#0c0d10] group-hover:border-[#0c0d10]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>

                {/* Expandable Architecture Telemetry Blueprint */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-7 border-t border-black/[0.06] grid lg:grid-cols-12 gap-8">
                        {/* Left: Pipeline Architecture Steps */}
                        <div className="lg:col-span-7">
                          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#0c0d10] mb-4">
                            <Layers className="w-3.5 h-3.5 text-[#E10600]" />
                            System Pipeline &amp; Execution Flow
                          </div>
                          <ol className="space-y-3">
                            {project.architecture.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-3.5 text-[14px] leading-[1.6] text-[#3a404c]">
                                <span className="mt-1 shrink-0 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#E10600]">
                                  0{sIdx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Right: Telemetry Metrics + Stack + Repo Link */}
                        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#0c0d10] mb-4">
                              <Cpu className="w-3.5 h-3.5 text-[#E10600]" />
                              Key Specs &amp; Stack
                            </div>
                            <div className="grid grid-cols-2 gap-3 mb-5">
                              {project.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="py-2.5 border-l-2 pl-3"
                                  style={{ borderColor: project.accent }}
                                >
                                  <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#666d7a]">
                                    {m.label}
                                  </div>
                                  <div className="text-[12.5px] font-medium text-[#0c0d10] mt-0.5">
                                    {m.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {project.tech_stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 rounded-full bg-[#f5f6f8] border border-black/[0.06] font-mono text-[10.5px] text-[#2c313b]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2">
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#0c0d10] hover:text-[#E10600] border-b border-[#0c0d10] hover:border-[#E10600] pb-1 transition-colors"
                            >
                              View Repositories on GitHub
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
