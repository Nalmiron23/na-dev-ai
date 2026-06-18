import { Fragment, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

type Props = {
  text: string
  className?: string
}

function Char({
  char,
  progress,
  range,
}: {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{char}</motion.span>
}

export default function ScrollRevealText({ text, className = '' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const words = text.split(' ')
  const total = words.reduce((n, w) => n + w.length, 0)
  let counter = 0

  return (
    <p ref={ref} className={className}>
      {words.map((word, wi) => {
        const chars = Array.from(word)
        return (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {chars.map((c) => {
                const start = counter / total
                const end = (counter + 1) / total
                counter += 1
                return (
                  <Char
                    key={counter}
                    char={c}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                )
              })}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </p>
  )
}
