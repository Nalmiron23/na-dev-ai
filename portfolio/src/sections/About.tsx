import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import ScrollRevealText from '../components/ScrollRevealText'

const PROFILE =
  'Self-driven software developer with experience designing and operating scalable AI and data-driven systems. My background spans full-stack development, machine learning engineering, and DevOps/MLOps, with a strong focus on turning complex ideas into reliable, production-ready solutions.'

const STRIP = [
  { k: 'Location', v: 'Rovaniemi, Finland' },
  {
    k: 'Languages',
    v: 'Spanish (native), English (native), Swedish (B1), Finnish (A2)',
  },
  {
    k: 'Focus',
    v: 'MLOps · AI Engineering · Cloud & Platform Engineering',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-12 gap-8">
        <FadeIn className="col-span-12 md:col-span-3">
          <GradientHeading className="section-heading">
            About
          </GradientHeading>
        </FadeIn>

        <div className="col-span-12 md:col-span-9 flex flex-col gap-12">
          <ScrollRevealText
            text={PROFILE}
            className="text-2xl md:text-3xl leading-snug text-ink font-display font-light"
          />

          <div className="grid sm:grid-cols-3 gap-6 border-t hairline pt-8">
            {STRIP.map((row, i) => (
              <FadeIn key={row.k} delay={i * 0.08} y={20}>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-2">
                  {row.k}
                </div>
                <div className="text-sm text-ink">{row.v}</div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-brand-cyan hover:gap-3 transition-all"
            >
              See full experience <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
