import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gauge, Flag, Bike, Compass } from 'lucide-react'

const ICONS = {
  '01': Flag,
  '02': Bike,
  '03': Gauge,
  '04': Compass,
}

// Simulated normalized telemetry trace curves (0..100 height) per discipline
const TELEMETRY_TRACES = {
  '01': {
    label: 'KARTING APEX TRACE',
    unit: 'CONSISTENCY',
    readout: '98.4%',
    note: 'Smooth braking release & tight apex carry across technical hairpins.',
    path: 'M0,78 C30,78 45,22 72,22 C96,22 108,68 138,68 C170,68 188,18 220,18 C252,18 266,58 296,58 C328,58 345,26 400,26',
  },
  '02': {
    label: 'RIDING LEAN & THROTTLE',
    unit: 'FLOW INDEX',
    readout: 'SMOOTH',
    note: 'Progressive throttle pick-up and sweeping rhythm along open mountain roads.',
    path: 'M0,62 C40,30 80,82 125,44 C170,14 215,72 260,36 C305,18 350,60 400,32',
  },
  '03': {
    label: 'F1 SPEED TRACE · KM/H',
    unit: 'TOP SPEED',
    readout: '328 km/h',
    note: 'Full-throttle DRS straights interrupted by razor-sharp 5G braking zones.',
    path: 'M0,84 L68,14 L82,14 L98,74 L168,18 L184,18 L198,66 L262,12 L310,12 L326,70 L400,22',
  },
  '04': {
    label: 'MOTOGP LEAN ANGLE · DEG',
    unit: 'PEAK LEAN',
    readout: '62°',
    note: 'Deep trail braking into fast direction changes on the edge of tire grip.',
    path: 'M0,55 C28,55 44,12 72,12 C98,12 114,88 148,88 C180,88 198,18 232,18 C264,18 282,82 316,82 C348,82 368,26 400,26',
  },
}

// Custom minimalist closed circuit SVG path (inspired by classic high-speed European layouts)
const CIRCUIT_PATH =
  'M 65 155 L 205 155 C 242 155 256 135 245 108 L 228 74 C 218 52 238 34 268 42 L 328 58 C 362 67 368 106 338 122 L 310 137 C 288 149 294 178 322 182 L 348 186 C 370 190 364 216 335 216 L 98 216 C 58 216 38 188 65 155 Z'

export default function Paddock({ paddock }) {
  const [activeCode, setActiveCode] = useState(paddock.disciplines[0].code)
  const active = paddock.disciplines.find((d) => d.code === activeCode) || paddock.disciplines[0]
  const trace = TELEMETRY_TRACES[active.code]

  return (
    <section id="paddock" className="relative bg-[#fafafa] border-y border-black/[0.06] py-24 md:py-32 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Eyebrow & Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-3">
              <span className="w-5 h-[1.5px] bg-[#E10600]" />
              {paddock.eyebrow}
            </div>
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.3rem)] font-medium tracking-[-0.035em] leading-[1.04] text-[#0c0d10]">
              Speed, balance &amp;{' '}
              <span className="font-serif italic text-[1.12em] font-normal text-[#E10600]">
                telemetry
              </span>{' '}
              — on and off the terminal.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[14.5px] leading-[1.68] text-[#4b5260]">
            {paddock.intro}
          </p>
        </div>

        {/* Discipline Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {paddock.disciplines.map((d) => {
            const Icon = ICONS[d.code] || Gauge
            const selected = d.code === activeCode
            return (
              <button
                key={d.code}
                type="button"
                onClick={() => setActiveCode(d.code)}
                className={`text-left p-5 rounded-2xl border transition-all duration-250 focus:outline-none ${
                  selected
                    ? 'bg-white border-[#0c0d10] shadow-[0_12px_36px_-18px_rgba(12,13,16,0.18)]'
                    : 'bg-white/60 border-black/[0.06] hover:border-black/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-mono text-[10px] tracking-[0.2em] ${selected ? 'text-[#E10600]' : 'text-[#666d7a]'}`}>
                    {d.code} · {d.tag}
                  </span>
                  <Icon className={`w-4 h-4 ${selected ? 'text-[#E10600]' : 'text-black/35'}`} />
                </div>
                <div className="font-display text-lg font-medium text-[#0c0d10]">
                  {d.name}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#666d7a]">
                  {d.metric_value}
                </div>
              </button>
            )
          })}
        </div>

        {/* Interactive Split Panel: Circuit Map + Engineering Parallel & Live Telemetry Trace */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT: Minimal SVG Track Map with Animated Racing Line Dot */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-black/[0.07] p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a]">
                Circuit Schematic // S1 · S2 · S3
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.16em] text-[#E10600]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] telemetry-dot" />
                LIVE LAP
              </span>
            </div>

            <div className="my-6">
              <svg viewBox="0 0 410 250" className="w-full h-auto overflow-visible" aria-label="Interactive racing line schematic">
                {/* Faint track bed */}
                <path
                  d={CIRCUIT_PATH}
                  fill="none"
                  stroke="#0c0d10"
                  strokeOpacity="0.08"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Crisp centerline */}
                <path
                  id="racingLinePath"
                  d={CIRCUIT_PATH}
                  fill="none"
                  stroke="#0c0d10"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                {/* Sector highlights */}
                <path
                  d={CIRCUIT_PATH}
                  fill="none"
                  stroke="#E10600"
                  strokeWidth="2.5"
                  strokeDasharray="165 900"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-1065"
                    dur="7s"
                    repeatCount="indefinite"
                  />
                </path>

                {/* Start / Finish checkered marker */}
                <line x1="120" y1="145" x2="120" y2="165" stroke="#E10600" strokeWidth="2.5" />
                <text x="112" y="138" className="fill-[#666d7a] font-mono text-[9px]" letterSpacing="0.16em">
                  S/F
                </text>
                <text x="276" y="34" className="fill-[#666d7a] font-mono text-[9px]" letterSpacing="0.16em">
                  S1
                </text>
                <text x="355" y="164" className="fill-[#666d7a] font-mono text-[9px]" letterSpacing="0.16em">
                  S2
                </text>
                <text x="195" y="236" className="fill-[#666d7a] font-mono text-[9px]" letterSpacing="0.16em">
                  S3
                </text>

                {/* Moving telemetry dot */}
                <circle r="4.5" fill="#E10600">
                  <animateMotion dur="7s" repeatCount="indefinite" path={CIRCUIT_PATH} />
                </circle>
              </svg>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-black/[0.06] font-mono text-[10px] tracking-[0.16em] text-[#666d7a]">
              <span>MODE: {active.name.toUpperCase()}</span>
              <span className="text-[#0c0d10] font-semibold">{trace.readout}</span>
            </div>
          </div>

          {/* RIGHT: Active Discipline Detail + Telemetry Waveform */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-black/[0.07] p-7 md:p-9 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.code}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#E10600]">
                    {active.code} // {active.tag}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#666d7a]">
                    {active.metric_label}: <strong className="text-[#0c0d10]">{active.metric_value}</strong>
                  </span>
                </div>

                <h3 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#0c0d10]">
                  {active.name}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[#4b5260] max-w-2xl">
                  {active.summary}
                </p>

                {/* Engineering Parallel Callout */}
                <div className="mt-6 pl-4 border-l-2 border-[#E10600]">
                  <span className="block font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#666d7a] mb-1">
                    Engineering Parallel
                  </span>
                  <p className="font-serif italic text-xl md:text-2xl text-[#0c0d10] leading-snug">
                    “{active.parallel}”
                  </p>
                </div>

                {/* Animated Telemetry Waveform */}
                <div className="mt-8 pt-6 border-t border-black/[0.06]">
                  <div className="flex items-center justify-between mb-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[#666d7a]">
                    <span>{trace.label}</span>
                    <span className="text-[#0c0d10]">{trace.unit}: {trace.readout}</span>
                  </div>
                  <svg viewBox="0 0 400 100" className="w-full h-24 overflow-visible" aria-hidden="true">
                    {/* Subtle reference hairlines */}
                    <line x1="0" y1="25" x2="400" y2="25" stroke="#0c0d10" strokeOpacity="0.06" strokeDasharray="3 6" />
                    <line x1="0" y1="50" x2="400" y2="50" stroke="#0c0d10" strokeOpacity="0.06" strokeDasharray="3 6" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="#0c0d10" strokeOpacity="0.06" strokeDasharray="3 6" />

                    <motion.path
                      d={trace.path}
                      fill="none"
                      stroke="#E10600"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <p className="mt-2 font-mono text-[11px] text-[#666d7a]">{trace.note}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
