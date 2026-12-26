import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'

export default function ContactFooter({ profile }) {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored safely
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: 'loading', text: 'Transmitting message...' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || 'Portfolio Inquiry',
          message: form.message,
        }),
      })
      if (!res.ok) throw new Error('Request failed')
      const data = await res.json()
      setStatus({ type: 'success', text: data.message })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus({
        type: 'fallback',
        text: `Backend offline — please email directly at ${profile.email}.`,
      })
    }
  }

  return (
    <footer id="contact" className="relative bg-white border-t border-black/[0.08] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-14 pb-20 border-b border-black/[0.08]">
          {/* LEFT: Direct Gmail & Social Links (NO phone number) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-4">
                <span className="w-5 h-[1.5px] bg-[#E10600]" />
                05 // PIT WALL COMMS
              </div>
              <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-medium tracking-[-0.035em] leading-[1.02] text-[#0c0d10]">
                Let’s build something{' '}
                <span className="font-serif italic text-[1.12em] font-normal text-[#E10600]">
                  unforgettable.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#4b5260]">
                Open to AI Engineering, Generative AI, and Python Full-Stack opportunities — or
                just talking RAG architectures, F1 strategy, and weekend rides.
              </p>

              {/* Prominent Gmail Channel */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0c0d10] text-white font-mono text-[12px] tracking-[0.04em] hover:bg-[#E10600] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-black/15 font-mono text-[11px] tracking-[0.14em] uppercase text-[#0c0d10] hover:border-[#0c0d10] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#E10600]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 font-mono text-xs tracking-[0.12em] uppercase">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#0c0d10] hover:text-[#E10600] transition-colors"
              >
                GitHub Repositories
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#0c0d10] hover:text-[#E10600] transition-colors"
              >
                LinkedIn Profile
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: Clean Contact Form wired to FastAPI POST /api/contact */}
          <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a] mb-2">
                  Name
                </label>
                <input
                  required
                  minLength={2}
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/15 focus:border-[#E10600] text-[15px] text-[#0c0d10] placeholder:text-black/30 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a] mb-2">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className="w-full px-0 py-2.5 bg-transparent border-b border-black/15 focus:border-[#E10600] text-[15px] text-[#0c0d10] placeholder:text-black/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a] mb-2">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="AI Engineer role, collaboration, or project idea"
                className="w-full px-0 py-2.5 bg-transparent border-b border-black/15 focus:border-[#E10600] text-[15px] text-[#0c0d10] placeholder:text-black/30 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#666d7a] mb-2">
                Message
              </label>
              <textarea
                required
                minLength={5}
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me what you're building..."
                className="w-full px-0 py-2.5 bg-transparent border-b border-black/15 focus:border-[#E10600] text-[15px] text-[#0c0d10] placeholder:text-black/30 focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0c0d10] text-white font-mono text-[11px] tracking-[0.16em] uppercase hover:bg-[#E10600] disabled:opacity-50 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                {status.type === 'loading' ? 'Sending...' : 'Send Dispatch'}
              </button>
              {status.type !== 'idle' && (
                <span
                  className={`font-mono text-[11px] ${
                    status.type === 'success' ? 'text-[#0c0d10]' : 'text-[#E10600]'
                  }`}
                >
                  {status.text}
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-[0.18em] uppercase text-[#666d7a]">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-10 kerb-stripe rounded-sm opacity-80" />
            <span>© {new Date().getFullYear()} {profile.name} · Bengaluru, India</span>
          </div>
          <span>Built with FastAPI · React · Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}
