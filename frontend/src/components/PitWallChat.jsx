import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'
import { localAskFallback } from '../data/fallback'

const QUICK_PROMPTS = [
  'Tell me about the Multimodal RAG platform',
  'What is his current internship?',
  'Explain the ICR & RPA project',
  'Why motorsports & AI?',
]

export default function PitWallChat() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Welcome to the Pit Wall. Ask me anything about Harshith’s AI/GenAI projects, FastAPI & Django stack, internships, education, or motorsports hobbies.',
      topics: ['FastAPI RAG Preview'],
    },
  ])

  const sendQuestion = async (rawText) => {
    const text = (rawText ?? question).trim()
    if (!text || loading) return
    setQuestion('')
    setMessages((prev) => [...prev, { role: 'user', text }])
    setLoading(true)

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text }),
      })
      if (!res.ok) throw new Error('API unavailable')
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.answer, topics: data.matched_topics || [] },
      ])
    } catch {
      const fallback = localAskFallback(text)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: fallback.answer, topics: fallback.matched_topics },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="pitwall" className="relative bg-white py-24 md:py-28">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E10600] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Pit Wall · Powered by FastAPI
          </div>
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium tracking-[-0.03em] text-[#0c0d10]">
            Query the{' '}
            <span className="font-serif italic text-[1.12em] font-normal text-[#0c0d10]/80">
              resume directly.
            </span>
          </h2>
        </div>

        {/* Minimal white terminal console */}
        <div className="rounded-3xl border border-black/[0.09] bg-[#fcfcfd] overflow-hidden shadow-[0_24px_60px_-38px_rgba(12,13,16,0.22)]">
          {/* Console Top Bar */}
          <div className="flex items-center justify-between px-6 py-3.5 border-b border-black/[0.06] bg-white">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E10600]" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0c0d10]">
                POST /api/ask
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#666d7a]">
              HARSHITH-KB · v1.0
            </span>
          </div>

          {/* Messages */}
          <div className="p-6 md:p-7 space-y-4 max-h-[340px] overflow-y-auto">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#666d7a] mb-1">
                  {msg.role === 'user' ? 'YOU' : 'PIT WALL AI'}
                </span>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-[14px] leading-[1.6] ${
                    msg.role === 'user'
                      ? 'bg-[#0c0d10] text-white'
                      : 'bg-white border border-black/[0.07] text-[#2c313b]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.topics?.length > 0 && msg.role === 'assistant' && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {msg.topics.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-[#E10600]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="font-mono text-[11px] tracking-[0.14em] text-[#666d7a]">
                Analyzing telemetry...
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-6 pb-3 flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendQuestion(p)}
                className="px-3 py-1.5 rounded-full bg-white border border-black/[0.09] hover:border-[#E10600] hover:text-[#E10600] transition-colors font-mono text-[10.5px] text-[#4b5260]"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendQuestion()
            }}
            className="flex items-center gap-3 px-6 py-4 border-t border-black/[0.06] bg-white"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about FastAPI, RAG, LangGraph, Samsung internship, or MotoGP..."
              className="flex-1 bg-transparent text-[14px] text-[#0c0d10] placeholder:text-[#8c93a0] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0c0d10] text-white hover:bg-[#E10600] disabled:opacity-35 transition-colors shrink-0"
              aria-label="Send question"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
