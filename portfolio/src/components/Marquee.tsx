import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

type Props = {
  items: string[]
  className?: string
}

export default function Marquee({ items, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])

  const row = [...items, ...items, ...items]

  return (
    <div
      ref={ref}
      className={`overflow-hidden py-8 ${className}`}
      aria-hidden="true"
    >
      <motion.div
        style={{ x, willChange: 'transform' }}
        className="flex gap-12 whitespace-nowrap font-display text-3xl md:text-5xl uppercase tracking-tight"
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="brand-gradient-text">{t}</span>
            <span className="text-ink-muted">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
