import { ArrowUpRight, Mic, PenLine, Radio } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import LiteYouTube from '../components/LiteYouTube'

const STRANDS = [
  {
    icon: PenLine,
    label: 'Writing',
    blurb: 'Long-form F1 analysis for La Mañana Neuquén.',
  },
  {
    icon: Mic,
    label: 'Broadcast & Radio',
    blurb: 'Weekly segments on LU5 Radio and streaming.',
  },
  {
    icon: Radio,
    label: 'Motorsports',
    blurb: 'Time behind the wheel, karting and rally.',
  },
]

const VIDEOS = [
  {
    id: 'gYZLoPN0Ygc',
    title:
      'Colapinto: P10 and P15 in Barcelona, Gasly’s Monaco podium, and the ADUO rule (LM Neuquén)',
  },
  {
    id: 'Kz5ZzjPntj0',
    title: 'Formula 1 and Franco Colapinto arrive at the Barcelona GP',
  },
  {
    id: 'epos2iAjyaU',
    title: 'Franco Colapinto finishes P10 in Barcelona after a penalty',
  },
  {
    id: 'DfFlYOxZFOA',
    title: 'Franco Colapinto races in Monaco: the secret behind his recent form',
  },
  {
    id: 'cG2JhOxRNsI',
    title: 'Monaco segment companion',
  },
]

export default function Motorsport() {
  return (
    <section id="writing" className="relative pt-32 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-12 gap-8 mb-14">
          <FadeIn className="col-span-12 md:col-span-5 lg:col-span-6 overflow-visible">
            <GradientHeading className="section-heading pr-2 leading-[1.05] pb-1 overflow-visible">
              Motorsport
            </GradientHeading>
          </FadeIn>

          <div className="col-span-12 md:col-span-7 lg:col-span-6 flex flex-col gap-8">
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-ink-muted leading-relaxed">
                Formula 1 written analysis for{' '}
                <span className="text-ink">La Mañana Neuquén</span>. Weekly
                radio and prime-time segments for{' '}
                <span className="text-ink">LU5 Radio</span>, LU5, and
                streaming, covering Franco Colapinto, Alpine, and the new
                wave of Argentine drivers. Plus motorsport behind the
                wheel, karting and rally.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="flex flex-wrap gap-3">
                {STRANDS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 rounded-full glass px-4 py-2"
                  >
                    <s.icon size={14} className="text-brand-cyan" />
                    <span className="text-sm font-medium">{s.label}</span>
                    <span className="text-xs text-ink-muted hidden sm:inline">
                      · {s.blurb}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        <FadeIn>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-5">
            Video gallery · F1 and Colapinto segments
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {VIDEOS.map((v, i) => (
            <FadeIn key={v.id} delay={i * 0.06}>
              <LiteYouTube id={v.id} title={v.title} />
              <div className="mt-3 text-sm text-ink-muted leading-snug">
                {v.title}
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <a
            href="https://www.lmneuquen.com/perfil/1947-nicolas-almiron-"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-[32px] bg-bg-elev/50 backdrop-blur-md p-8 md:p-10 hover:bg-bg-elev/70 hover:-translate-y-1 transition-all shadow-[0_30px_80px_-50px_rgba(34,211,238,0.3)] mb-16"
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-brand-cyan/80 mb-5">
              <Radio size={14} />
              La Mañana Neuquén · Author profile
            </div>
            <div className="flex items-end justify-between gap-6">
              <div className="font-display uppercase text-3xl md:text-5xl leading-none brand-gradient-text">
                Read my articles on LMN
              </div>
              <ArrowUpRight
                size={32}
                className="text-brand-cyan flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </a>
        </FadeIn>

        <FadeIn>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-5">
            Motorsports · On track
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {['kart_main_1', 'kart_main_2', 'kart_main_3'].map((name, i) => (
            <FadeIn key={name} delay={i * 0.06}>
              <img
                src={`/img/${name}.jpg`}
                alt="Motorsports"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-[28px] shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
              />
            </FadeIn>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-5">
          {['karting_1', 'karting_2', 'kart_3'].map((name, i) => (
            <FadeIn key={name} delay={i * 0.06}>
              <img
                src={`/img/${name}.jpg`}
                alt="Motorsports"
                loading="lazy"
                className="w-full aspect-square object-cover rounded-[24px] shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
