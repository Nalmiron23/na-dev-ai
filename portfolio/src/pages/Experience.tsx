import { Link } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import Footer from '../components/Footer'
import { GhostButton, PillButton } from '../components/Buttons'
import { EXPERIENCES } from '../data/experiences'

type Entry = {
  title: string
  org: string
  link?: string
  location?: string
  period: string
  body: string
}

const JOBS: Entry[] = EXPERIENCES.map((e) => ({
  title: e.title,
  org: e.org,
  link: e.link,
  location: e.location,
  period: e.period,
  body: e.body,
}))

const EDUCATION: Entry[] = [
  {
    title: 'BSc Applied Artificial Intelligence',
    org: 'IU Internationale Hochschule',
    location: 'Berlin',
    period: '2022 to 2027',
    body: 'AI specialization across ML, data, and applied systems.',
  },
  {
    title: 'Full Stack Program',
    org: 'Integrify',
    location: 'Helsinki',
    period: '',
    body:
      'JS/TS, React/Redux, Angular, Tailwind. Java, Spring Boot, C#, ASP.NET Core, PostgreSQL, REST.',
  },
]

const CERTS: Entry[] = [
  {
    title: 'Cisco Junior Cybersecurity Analyst',
    org: 'Cisco',
    period: '',
    body: 'Certified.',
  },
  {
    title: 'Machine Learning Engineer Career Track',
    org: 'DataCamp',
    period: '',
    body: 'End-to-end ML engineering track.',
  },
  {
    title: 'Computational Neuroscience',
    org: 'University of Washington',
    period: '',
    body: 'Coursework on the computational principles behind neural systems.',
  },
  {
    title: 'Transformational Leadership, GLP Certification',
    org: 'Amara Collaboration',
    period: '',
    body: 'Global Leadership Profile (GLP) certification and action-logic training.',
  },
  {
    title: 'Essential Cloud Infrastructure on GCP',
    org: 'Google Cloud',
    period: '',
    body: 'Core GCP infrastructure foundations.',
  },
  {
    title: 'Machine Learning on Azure',
    org: 'Microsoft',
    period: '',
    body: 'Applied ML services on Azure.',
  },
]

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="relative border-l border-brand-cyan/20 pl-6 md:pl-10 space-y-10">
      {items.map((e, i) => (
        <FadeIn key={`${e.title}-${i}`} delay={i * 0.05}>
          <li className="relative">
            <span className="absolute -left-[34px] md:-left-[46px] top-1.5 w-3 h-3 rounded-full bg-brand-gradient shadow-glow" />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
              <h3 className="font-display uppercase text-xl md:text-2xl">
                {e.title}
              </h3>
              {e.link ? (
                <a
                  href={e.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cyan text-sm hover:underline"
                >
                  · {e.org}
                </a>
              ) : (
                <span className="text-brand-cyan text-sm">· {e.org}</span>
              )}
              {e.location ? (
                <span className="text-ink-muted text-sm">· {e.location}</span>
              ) : null}
            </div>
            {e.period ? (
              <div className="text-xs uppercase tracking-[0.25em] text-ink-muted mb-3">
                {e.period}
              </div>
            ) : null}
            <p className="text-ink-muted leading-relaxed max-w-3xl">
              {e.body}
            </p>
          </li>
        </FadeIn>
      ))}
    </ol>
  )
}

export default function Experience() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-5">
          <div className="glass rounded-2xl flex items-center justify-between px-4 py-2.5">
            <Link
              to="/"
              className="flex items-center gap-3 text-sm hover:text-brand-cyan transition-colors"
            >
              <ArrowLeft size={16} />
              <img
                src="/logo.png"
                alt="Nicolás Almirón"
                width={28}
                height={28}
                className="rounded-md object-contain"
              />
              <span className="font-display uppercase tracking-wide">
                Back home
              </span>
            </Link>
            <PillButton href="/nicolas_cv_2026.pdf" external>
              <Download size={14} />
              Download CV
            </PillButton>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20 mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-4">
            Curriculum Vitae
          </div>
          <GradientHeading as="h1" className="hero-headline mb-6">
            Experience
          </GradientHeading>
          <p className="max-w-2xl text-ink-muted leading-relaxed">
            Full work history, education, and certifications. The downloadable
            PDF mirrors this page.
          </p>
        </FadeIn>

        <div className="mt-20">
          <FadeIn>
            <h2 className="font-display uppercase text-3xl mb-10 brand-gradient-text">
              Experience
            </h2>
          </FadeIn>
          <Timeline items={JOBS} />
        </div>

        <div className="mt-24">
          <FadeIn>
            <h2 className="font-display uppercase text-3xl mb-10 brand-gradient-text">
              Education
            </h2>
          </FadeIn>
          <Timeline items={EDUCATION} />
        </div>

        <div className="mt-24">
          <FadeIn>
            <h2 className="font-display uppercase text-3xl mb-10 brand-gradient-text">
              Certifications
            </h2>
          </FadeIn>
          <Timeline items={CERTS} />
        </div>

        <div className="mt-20 flex flex-wrap gap-3">
          <PillButton href="/nicolas_cv_2026.pdf" external>
            <Download size={14} />
            Download CV
          </PillButton>
          <GhostButton href="/">
            <ArrowLeft size={14} />
            Back home
          </GhostButton>
        </div>
      </main>

      <Footer />
    </>
  )
}
