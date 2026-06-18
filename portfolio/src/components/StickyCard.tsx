import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

type Props = {
  index: number
  total: number
  children: ReactNode
}

export default function StickyCard({ index, total, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div
      ref={ref}
      className="sticky top-24"
      style={{ top: `calc(6rem + ${index * 24}px)` }}
    >
      <motion.div
        style={{ scale, willChange: 'transform' }}
        className="rounded-[32px] bg-bg-elev/70 backdrop-blur-md shadow-[0_30px_80px_-40px_rgba(34,211,238,0.2)] overflow-hidden"
      >
        {children}
      </motion.div>
    </div>
  )
}
