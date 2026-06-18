import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import StickyCard from '../components/StickyCard'
import { GhostButton } from '../components/Buttons'
import { EXPERIENCES, type Experience } from '../data/experiences'

function mshots(url: string, w = 1200) {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=${w}`
}

function SitePreview({ e }: { e: Experience }) {
  const [failed, setFailed] = useState(false)
  const src = e.preview ?? (e.link ? mshots(e.link) : null)
  if (!src || failed) {
    return e.logo ? (
      <img
        src={e.logo}
        alt={`${e.org} logo`}
        loading="lazy"
        className="max-h-full max-w-[60%] object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]"
      />
    ) : (
      <span className="font-display text-xl brand-gradient-text uppercase text-center px-2">
        {e.org}
      </span>
    )
  }
  return (
    <img
      src={src}
      alt={`${e.org} website preview`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 w-full h-full object-cover object-top"
    />
  )
}

const FEATURED = EXPERIENCES.filter((e) => e.featured)
const OTHERS = EXPERIENCES.filter((e) => !e.featured)

const SELECTED_PROJECTS = [
  {
    name: 'Vertical Development Self-Assessment',
    logo: 'https://shiftinghorizons.io/img/logo_sh_positive_wbg.png',
    logoAlt: 'Shifting Horizons logo',
    blurb:
      'A developmental self-assessment within the Shifting Horizons ecosystem. Explore your own action logics and get an initial read on which are most present.',
  },
  {
    name: 'Amara Online Coaching Cards',
    logo: '/amara_logo.png',
    logoAlt: 'Amara logo',
    blurb:
      'An online tool for coaches, facilitators and leaders to bring more creativity, depth and playfulness into remote sessions and workshops.',
  },
]

function FeaturedBody({ e, index }: { e: Experience; index: number }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <div className="p-8 md:p-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="font-display text-5xl md:text-6xl brand-gradient-text leading-none">
            {num}
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted">
              {e.category}
            </div>
            <div className="font-display uppercase text-2xl md:text-3xl">
              {e.org}
            </div>
          </div>
        </div>
        {e.link ? (
          <GhostButton href={e.link} external>
            Visit
            <ArrowUpRight size={14} />
          </GhostButton>
        ) : null}
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <div className="text-sm uppercase tracking-[0.2em] text-brand-cyan/80">
            {e.title} · {e.period}
          </div>
          <p className="text-ink-muted leading-relaxed">{e.body}</p>
        </div>
        <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-bg-elev/40 flex items-center justify-center shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
          {e.logo ? (
            <img
              src={e.logo}
              alt={`${e.org} logo`}
              loading="lazy"
              className="w-3/5 max-w-[260px] h-auto object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.25)]"
            />
          ) : (
            <span className="font-display text-3xl brand-gradient-text uppercase">
              {e.org}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function RoleCard({ e }: { e: Experience }) {
  const Wrap: 'a' | 'div' = e.link ? 'a' : 'div'
  const wrapProps = e.link
    ? { href: e.link, target: '_blank', rel: 'noopener noreferrer' }
    : {}
  return (
    <Wrap
      {...wrapProps}
      className="group block rounded-[28px] bg-bg-elev/40 p-6 shadow-[0_8px_40px_rgba(0,0,0,0.35)] hover:bg-bg-elev/60 transition-colors h-full"
    >
      <div className="relative aspect-[16/9] rounded-[24px] mb-5 bg-gradient-to-br from-brand-cyan/10 via-brand-sky/5 to-brand-blue/10 flex items-center justify-center overflow-hidden">
        <SitePreview e={e} />
      </div>
      <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-2">
        {e.category}
      </div>
      <h4 className="font-display uppercase text-lg mb-1 group-hover:text-brand-cyan transition-colors">
        {e.org}
      </h4>
      <div className="text-sm text-brand-cyan/80 mb-1">{e.title}</div>
      <div className="text-xs uppercase tracking-[0.2em] text-ink-muted mb-3">
        {e.period}
        {e.location ? ` · ${e.location}` : ''}
      </div>
      <p className="text-sm text-ink-muted leading-relaxed">{e.summary}</p>
      {e.link ? (
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-brand-cyan">
          Visit <ArrowUpRight size={14} />
        </span>
      ) : null}
    </Wrap>
  )
}

export default function Showcase() {
  return (
    <section id="work" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <GradientHeading className="section-heading mb-12">
            Work
          </GradientHeading>
        </FadeIn>

        <div className="relative">
          {FEATURED.map((e, i) => (
            <div
              key={e.slug}
              className="mb-10"
              style={{ marginBottom: i === FEATURED.length - 1 ? 0 : '4rem' }}
            >
              <StickyCard index={i} total={FEATURED.length}>
                <FeaturedBody e={e} index={i} />
              </StickyCard>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <FadeIn>
            <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-4">
              More Experience
            </div>
            <h3 className="font-display uppercase text-3xl md:text-4xl mb-3">
              Additional Roles
            </h3>
            <p className="text-ink-muted leading-relaxed mb-10 max-w-2xl">
              A selection of roles across DevOps, full-stack, and AI
              engineering.
            </p>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {OTHERS.map((e, i) => (
              <FadeIn key={e.slug} delay={i * 0.06}>
                <RoleCard e={e} />
              </FadeIn>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <FadeIn>
            <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-4">
              Selected Projects
            </div>
            <h3 className="font-display uppercase text-3xl md:text-4xl mb-10">
              More things I&apos;ve shipped
            </h3>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {SELECTED_PROJECTS.map((s, i) => (
              <FadeIn key={s.name} delay={i * 0.08}>
                <div className="block rounded-[28px] bg-bg-elev/40 p-6 shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
                  <div className="aspect-[16/9] rounded-[24px] mb-5 bg-gradient-to-br from-brand-cyan/10 via-brand-sky/5 to-brand-blue/10 flex items-center justify-center p-6 overflow-hidden">
                    <img
                      src={s.logo}
                      alt={s.logoAlt}
                      loading="lazy"
                      className="max-h-full max-w-[60%] object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]"
                    />
                  </div>
                  <h4 className="font-display uppercase text-lg mb-2">
                    {s.name}
                  </h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {s.blurb}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
