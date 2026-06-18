import { useMemo, useState } from 'react'

const quickPrompts = [
  'Can we schedule a 30-minute intro call next week?',
  'I need help with AI infra/perf — available for a quick consult?',
  'Are you open for a short build/POC sprint this month?',
]

export default function ChatDock() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending'>('idle')

  const disabled = !message.trim() || status === 'sending'

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('Portfolio chat – fast response requested')
    const body = encodeURIComponent(`${message.trim()}

Sent from landing page chat widget.`)
    return `mailto:hello@nicosystms.dev?subject=${subject}&body=${body}`
  }, [message])

  const handleSend = () => {
    if (disabled) return
    setStatus('sending')
    window.location.href = mailtoHref
    setTimeout(() => {
      setStatus('idle')
      setMessage('')
      setOpen(false)
    }, 200)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        type="button"
        className="rounded-full border border-white/15 bg-black/60 px-4 py-3 text-sm font-semibold text-white shadow-panel transition hover:border-accent-cyan/60 hover:text-accent-cyan"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? 'Close chat' : 'Chat / Ping me'}
      </button>

      {open ? (
        <div className="mt-3 w-80 space-y-3 rounded-3xl border border-white/10 bg-night-800/95 p-4 text-white shadow-panel backdrop-blur-xl">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-accent-cyan">Pit Radio</p>
              <p className="text-sm text-white/70">Fast replies from hello@nicosystms.dev</p>
            </div>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/60">
              <span className="h-2 w-2 rounded-full bg-accent-lime" /> Online
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/80 transition hover:border-accent-cyan/50 hover:text-accent-cyan"
                onClick={() => setMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <textarea
            className="min-h-[96px] w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-sm text-white outline-none transition focus:border-accent-cyan/60"
            placeholder="Drop a note with context, timelines, and preferred channel."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className={`flex-1 rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                disabled
                  ? 'cursor-not-allowed border border-white/10 bg-white/5 text-white/40'
                  : 'glow-border border border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan hover:bg-accent-cyan/20'
              }`}
              onClick={handleSend}
              disabled={disabled}
            >
              {status === 'sending' ? 'Opening mail…' : 'Send via email'}
            </button>
            <a
              className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/80 transition hover:border-accent-cyan/50 hover:text-accent-cyan"
              href="https://cal.com"
              target="_blank"
              rel="noreferrer"
            >
              Cal.com
            </a>
            <a
              className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/80 transition hover:border-accent-cyan/50 hover:text-accent-cyan"
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}
