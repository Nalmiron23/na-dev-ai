import { Bike, BrainCircuit, Code2, Flag } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import Marquee from '../components/Marquee'

const PASSIONS = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    blurb: 'The engineering craft, from data and training pipelines to deployment.',
  },
  {
    icon: Code2,
    title: 'Software Development',
    blurb: 'Full-stack systems built clean, simple, and reliable in production.',
  },
  {
    icon: Bike,
    title: 'Road Cycling',
    blurb: 'Long days on Lapland roads. Endurance, patience, and a clear head.',
  },
  {
    icon: Flag,
    title: 'Motorsport',
    blurb: 'Formula 1 from the analytical side. Strategy, data, and stories.',
  },
]

const STACK = [
  // Frontend
  'JavaScript',
  'TypeScript',
  'Vue.js',
  'Vuetify',
  'React',
  // Backend & ML
  'Node.js',
  'Python',
  'FastAPI',
  'PyTorch',
  'PyTorch Lightning',
  'MLflow',
  'LangChain',
  'OpenAI',
  'n8n',
  // DevOps & Infra
  'Docker',
  'Kubernetes',
  'Jenkins',
  'GitHub Actions',
  'Terraform',
  'AWS',
  'GCP',
  'Firebase',
  'Linux',
  'Git',
  // Observability
  'Prometheus',
  'Grafana',
]

export default function BeyondCode() {
  return (
    <section id="beyond" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <GradientHeading className="section-heading mb-16">
            Beyond Code
          </GradientHeading>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PASSIONS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08}>
              <div className="group h-full rounded-[28px] bg-bg-elev/40 backdrop-blur-md p-6 hover:bg-bg-elev/60 transition-all hover:-translate-y-1 shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
                <div className="w-11 h-11 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center mb-5 group-hover:bg-brand-cyan/20 transition-colors">
                  <p.icon size={20} className="text-brand-cyan" />
                </div>
                <h3 className="font-display uppercase text-lg mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {p.blurb}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="mt-20 border-y hairline bg-bg-elev/40">
        <Marquee items={STACK} />
      </div>
    </section>
  )
}
