const SECTORS = [
  { id: 'top', label: 'GRID' },
  { id: 'projects', label: 'S1–S3' },
  { id: 'experience', label: 'STINT' },
  { id: 'specs', label: 'SPEC' },
  { id: 'paddock', label: 'PADDOCK' },
  { id: 'pitwall', label: 'AI' },
  { id: 'contact', label: 'COMMS' },
]

export default function SectorNav({ activeSection }) {
  return (
    <aside
      aria-label="Section telemetry index"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 pointer-events-auto"
    >
      {SECTORS.map((s) => {
        const active = activeSection === s.id
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.2em] transition-all duration-200 ${
                active
                  ? 'text-[#0c0d10] opacity-100 translate-x-0 font-semibold'
                  : 'text-[#666d7a] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block transition-all duration-300 rounded-full ${
                active
                  ? 'w-6 h-[2px] bg-[#E10600]'
                  : 'w-2.5 h-[1.5px] bg-black/20 group-hover:w-5 group-hover:bg-black/60'
              }`}
            />
          </a>
        )
      })}
    </aside>
  )
}
