import { Cpu, Layers, Server } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'

const PILLARS = [
  {
    icon: Server,
    title: 'DevOps & Platform Engineering',
    line: 'I automate infrastructure and ship reliably at scale.',
    tags: [
      'Docker',
      'Kubernetes',
      'Terraform',
      'Jenkins',
      'GitHub Actions',
      'AWS (EKS/ECS)',
      'CloudFormation',
      'Prometheus',
      'Grafana',
      'CI/CD',
    ],
  },
  {
    icon: Layers,
    title: 'Full-Stack Development',
    line: 'I build clean, maintainable products front to back.',
    tags: [
      'TypeScript',
      'Vue.js',
      'Vuetify',
      'React',
      'Node.js',
      'FastAPI',
      'PostgreSQL',
      'REST APIs',
      'Firebase / GCP',
    ],
  },
  {
    icon: Cpu,
    title: 'AI / ML & MLOps Engineering',
    line: 'I take models from training to production and keep them observable.',
    tags: [
      'Python',
      'PyTorch',
      'PyTorch Lightning',
      'MLflow',
      'MLOps',
      'LangChain',
      'OpenAI',
      'RAG',
      'LLM agents',
      'n8n',
      'Semantic scoring',
    ],
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <GradientHeading className="section-heading mb-3">
            What I Do
          </GradientHeading>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-muted mb-12">
            Three pillars · one engineering practice
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-5">
          {PILLARS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div className="group h-full rounded-[28px] bg-bg-elev/40 backdrop-blur-md p-7 hover:bg-bg-elev/60 transition-colors flex flex-col shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
                <div className="w-11 h-11 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center mb-6 group-hover:bg-brand-cyan/20 transition-colors">
                  <p.icon size={20} className="text-brand-cyan" />
                </div>
                <h3 className="font-display uppercase text-xl mb-3 leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-6">
                  {p.line}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full border border-brand-cyan/15 text-ink-muted bg-white/[0.02]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
