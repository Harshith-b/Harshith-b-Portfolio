import { motion } from 'framer-motion'
import { Award, GraduationCap } from 'lucide-react'

export default function Experience({ experience, education, certifications }) {
  return (
    <section id="experience" className="relative bg-[#fafafa] border-y border-black/[0.06] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-3">
            <span className="w-5 h-[1.5px] bg-[#E10600]" />
            02 // CAREER STINTS &amp; CREDENTIALS
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-[-0.035em] leading-[1.05] text-[#0c0d10]">
            Experience built lap by{' '}
            <span className="font-serif italic text-[1.12em] font-normal text-[#0c0d10]/80">
              disciplined lap.
            </span>
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="relative border-l border-black/[0.12] pl-6 md:pl-10 space-y-14">
          {experience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline marker dot */}
              <span
                className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-3 h-3 rounded-full border-2 border-[#fafafa] ${
                  item.status === 'CURRENT' ? 'bg-[#E10600]' : 'bg-[#0c0d10]'
                }`}
              />

              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#E10600] font-semibold">
                  {item.sector}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#666d7a]">
                  {item.period}
                </span>
                {item.status === 'CURRENT' && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E10600]/10 text-[#E10600] font-mono text-[9px] tracking-[0.18em] uppercase font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] telemetry-dot" />
                    Active
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[-0.025em] text-[#0c0d10]">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-xs tracking-[0.12em] uppercase text-[#4b5260]">
                {item.company} · {item.location}
              </p>

              <ul className="mt-5 space-y-2.5 max-w-3xl">
                {item.highlights.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#3a404c]">
                    <span className="mt-2.5 w-3 h-px bg-black/30 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-[10.5px] text-[#3a404c]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Certifications Row */}
        <div className="mt-20 pt-14 border-t border-black/[0.08] grid lg:grid-cols-12 gap-10">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#666d7a] mb-4">
              <GraduationCap className="w-4 h-4 text-[#E10600]" />
              Education
            </div>
            <h3 className="font-display text-xl md:text-2xl font-medium tracking-[-0.02em] text-[#0c0d10]">
              {education.institution}
            </h3>
            <p className="mt-1.5 text-[15px] text-[#3a404c]">{education.degree}</p>
            <div className="mt-4 flex flex-wrap items-center gap-6 font-mono text-xs text-[#4b5260]">
              <span>{education.period}</span>
              <span className="text-[#0c0d10] font-semibold">GPA {education.gpa}</span>
            </div>
          </motion.div>

          {/* Certifications */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#666d7a] mb-4">
              <Award className="w-4 h-4 text-[#E10600]" />
              Certifications &amp; Training
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white p-6 rounded-2xl border border-black/[0.06]"
                >
                  <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#E10600]">
                    {cert.period}
                  </div>
                  <h4 className="mt-2 font-display text-lg font-medium text-[#0c0d10] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[#666d7a] mt-0.5">{cert.issuer}</p>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#4b5260]">{cert.summary}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
