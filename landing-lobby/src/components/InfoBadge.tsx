import { useState } from 'react'

type InfoBadgeProps = {
  title: string
  description: string
}

export default function InfoBadge({ title, description }: InfoBadgeProps) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:border-accent-cyan hover:text-accent-cyan"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        Info
      </button>
      {open ? (
        <div className="absolute right-0 top-full z-50 mt-3 w-72 max-w-sm rounded-3xl border border-accent-cyan/30 bg-night-900/95 p-5 text-sm text-white/90 shadow-[0_15px_40px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
          <div className="absolute -top-2 right-6 h-4 w-4 rotate-45 rounded-sm border-l border-t border-accent-cyan/30 bg-night-900/95" />
          <p className="font-display text-[11px] uppercase tracking-[0.5em] text-accent-cyan">
            {title}
          </p>
          <p className="mt-3 leading-relaxed text-white/85">{description}</p>
        </div>
      ) : null}
    </div>
  )
}
