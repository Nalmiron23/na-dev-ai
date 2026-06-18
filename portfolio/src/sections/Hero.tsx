import { motion } from 'framer-motion'
import { ArrowDown, Download, Flag } from 'lucide-react'
import Magnet from '../components/Magnet'
import { GhostButton, PillButton } from '../components/Buttons'

const EASE = [0.25, 0.1, 0.25, 1] as const

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  }
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full bg-grid-fade flex items-center"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[120vmin] h-[120vmin] rounded-full bg-brand-cyan/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[60vmin] h-[60vmin] rounded-full bg-brand-blue/10 blur-[100px]" />
      </div>

      <div className="absolute top-28 left-6 text-[10px] uppercase tracking-[0.25em] text-ink-muted hidden sm:block whitespace-nowrap">
        Rovaniemi, FI
      </div>
      <div className="absolute top-28 right-6 max-w-[calc(100vw-3rem)] text-[10px] uppercase tracking-[0.2em] text-ink-muted hidden sm:block whitespace-nowrap text-right">
        AI · ML · Motorsport
      </div>
      <div className="relative mx-auto max-w-7xl px-6 w-full grid grid-cols-12 gap-6 pt-32 pb-20">
        <div className="col-span-12 flex flex-col items-center text-center gap-10">
          <Magnet padding={150} strength={3} className="w-full flex justify-center">
            <img
              src="/logo.png"
              alt="Nico Almiron neural network head logo"
              width={520}
              height={520}
              className="block mx-auto max-w-full h-auto object-contain select-none drop-shadow-[0_0_60px_rgba(34,211,238,0.25)] mix-blend-lighten"
              style={{ width: 'clamp(14rem, 70vw, 36rem)' }}
              draggable={false}
            />
          </Magnet>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-display font-extrabold uppercase brand-gradient-text hero-headline max-w-5xl text-center"
          >
            AI Engineer · MLOps · DevOps · Full-Stack
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="max-w-2xl text-ink-muted text-base md:text-lg leading-relaxed"
          >
            I design, ship, and operate reliable AI and data-driven systems
            end to end, from full-stack product to ML pipelines to production
            cloud infrastructure. Based in Finland, open to remote roles
            worldwide.
          </motion.p>

          <motion.div
            {...fadeUp(0.3)}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <PillButton href="#work">
              <Flag size={14} />
              View my work
            </PillButton>
            <GhostButton href="#writing">
              Read my F1 writing →
            </GhostButton>
            <GhostButton href="/nicolas_cv_2026.pdf" external>
              <Download size={14} />
              Download CV
            </GhostButton>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-muted hover:text-brand-cyan"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </motion.a>
    </section>
  )
}
