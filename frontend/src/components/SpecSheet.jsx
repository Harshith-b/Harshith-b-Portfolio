import { motion } from 'framer-motion'

export default function SpecSheet({ skillsMatrix }) {
  return (
    <section id="specs" className="relative bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-3">
              <span className="w-5 h-[1.5px] bg-[#E10600]" />
              03 // TECHNICAL SPEC SHEET
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-[-0.035em] leading-[1.05] text-[#0c0d10]">
              Homologated{' '}
              <span className="font-serif italic text-[1.12em] font-normal text-[#0c0d10]/80">
                stack &amp; tooling.
              </span>
            </h2>
          </div>
          <span className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#666d7a]">
            CHASSIS REV · 2026.12
          </span>
        </div>

        {/* Spec Table */}
        <div className="divide-y divide-black/[0.08]">
          {skillsMatrix.map((group, idx) => (
            <motion.div
              key={group.code}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="py-8 grid md:grid-cols-12 gap-5 items-baseline"
            >
              <div className="md:col-span-2 font-mono text-[11px] tracking-[0.2em] text-[#E10600] font-medium">
                {group.code}
              </div>
              <div className="md:col-span-3 font-display text-lg md:text-xl font-medium tracking-[-0.02em] text-[#0c0d10]">
                {group.category}
              </div>
              <div className="md:col-span-7 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full border border-black/[0.09] bg-white hover:border-[#E10600] hover:text-[#E10600] transition-colors font-mono text-[11px] text-[#2c313b] cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subtle motorsport kerb accent hairline */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-[3px] w-24 kerb-stripe rounded-full opacity-85" />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a]">
            Currently expanding into Agentic AI · LangGraph · Model Context Protocol (MCP)
          </span>
        </div>
      </div>
    </section>
  )
}
