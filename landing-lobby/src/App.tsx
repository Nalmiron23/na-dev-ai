import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Formatter } from 'recharts/types/component/DefaultTooltipContent'

import BackgroundCarousel from './components/BackgroundCarousel'
import InfoBadge from './components/InfoBadge'
import {
  type TelemetryChannelKey,
  tokenHistory,
} from './data/tokenTelemetry'
import ChatDock from './components/ChatDock'

const menuSections = [
  {
    id: 'home',
    label: 'Home',
    subtitle: 'Mission control',
    info: 'Race control dashboard translated to engineering status: telemetry here = real-time AI/token metrics, availability, and the flagship engagement summary.',
  },
  {
    id: 'start',
    label: 'Start Session',
    subtitle: 'Book the next stint',
    info: '“Start Session” is rally-speak for kicking off collaboration—book a scoping call, align requirements, or request rapid support just like heading to the start line.',
  },
  {
    id: 'profile',
    label: 'Driver Profile',
    subtitle: 'AI / MLOps Engineer',
    info: 'Driver Profile = résumé snapshot. It highlights core roles, toolsets, and how the racing mindset maps to disciplined software/ML delivery.',
  },
  {
    id: 'log',
    label: 'Engineering Log',
    subtitle: 'Recent stints & wins',
    info: 'Engineering Log parallels a race logbook: it’s the professional experience history with responsibilities, stacks, and measurable outcomes spelled out for hiring teams.',
  },
  {
    id: 'garage',
    label: 'Garage & Stack',
    subtitle: 'Tooling & systems',
    info: 'Garage & Stack = technical inventory. Every “part” listed here corresponds to concrete languages, frameworks, infra, and observability platforms in active use.',
  },
  {
    id: 'projects',
    label: 'Cars in the Stable',
    subtitle: 'Select a build',
    info: 'Cars in the Stable refers to flagship projects/case studies—each card is a full software/ML system with lessons learned and demonstrable results.',
  },
  {
    id: 'contact',
    label: 'Pit Radio',
    subtitle: 'Contact & socials',
    info: 'Pit Radio simply means communication channels: email, socials, and availability signals for HR, recruiters, or partners.',
  },
]

const backgroundImages = [
  '/images/garage-dark.jpg',
  '/images/rally-stage.jpg',
  '/images/pitwall-night.jpg',
]

const telemetryChannels: {
  key: TelemetryChannelKey
  label: string
  color: string
}[] = [
  { key: 'openai', label: 'OpenAI', color: '#00E5FF' },
  { key: 'anthropic', label: 'Anthropic', color: '#A4FF3F' },
  { key: 'other', label: 'Other', color: '#FFB347' },
]

type ChartPoint = (typeof tokenHistory)[number] & { label: string }

type TelemetrySummary = {
  total: number
  sevenTotal: number
  today: number
  topChannel: {
    key: TelemetryChannelKey
    label: string
    value: number
  } | null
}

function App() {
  const [activeSection, setActiveSection] = useState(menuSections[0].id)
  const activeMeta = menuSections.find((section) => section.id === activeSection)

  const chartData = useMemo(
    () =>
      tokenHistory.map((day) => ({
        ...day,
        label: new Date(day.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        }),
      })),
    [],
  )

  const telemetryStats = useMemo(() => {
    const total = tokenHistory.reduce(
      (acc, day) => acc + day.openai + day.anthropic + day.other,
      0,
    )
    const lastSeven = tokenHistory.slice(-7)
    const sevenTotal = lastSeven.reduce(
      (acc, day) => acc + day.openai + day.anthropic + day.other,
      0,
    )
    const today = tokenHistory[tokenHistory.length - 1]

    const channelOrdering = telemetryChannels
      .map((channel) => ({
        key: channel.key,
        label: channel.label,
        value: tokenHistory.reduce((acc, day) => acc + day[channel.key], 0),
      }))
      .sort((a, b) => b.value - a.value)

    return {
      total,
      sevenTotal,
      today: today.openai + today.anthropic + today.other,
      topChannel: channelOrdering[0] ?? null,
    }
  }, [])

  const renderActivePanel = () => {
    switch (activeSection) {
      case 'start':
        return <StartSessionPanel />
      case 'profile':
        return <ProfilePanel />
      case 'log':
        return <EngineeringLogPanel />
      case 'garage':
        return <GaragePanel />
      case 'projects':
        return <ProjectsPanel />
      case 'contact':
        return <ContactPanel />
      default:
        return null
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-night-900 text-white">
      <BackgroundCarousel images={backgroundImages} />
      <div className="relative z-10 min-h-screen bg-night-900/85 px-4 pb-12 pt-8 text-white backdrop-blur-2xl lg:px-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <header className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-black/30 p-6 shadow-panel backdrop-blur-xl md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.4em] text-accent-cyan">
                Nico AI Engineering Garage
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-wide">
                Race Control · AI Telemetry · Systems Engineering
              </h1>
              <p className="mt-1 text-sm text-white/80">
                Helsinki · Remote Worldwide · Available for select stints
              </p>
            </div>
            <div className="glow-border w-full max-w-sm rounded-2xl bg-amber-100/10 p-4 text-sm text-amber-100 shadow-panel">
              <p className="font-semibold text-amber-200">Mission Sticky</p>
              <p className="mt-1 text-white/90">
                En route to becoming an
                <span className="text-accent-lime"> Inference Engineer</span> === GPU
                Engineer, LLM Performance Engineer, ML Systems Solutions Engineer,
                LLM Serving Engineer && Race Track Engineer for Formula / GT / Rally
                teams.
              </p>
            </div>
          </header>

          <main className="grid gap-6 lg:grid-cols-[320px,1fr]">
            <nav className="rounded-3xl border border-white/5 bg-black/40 p-4 shadow-panel backdrop-blur-xl">
              <div className="mb-4 text-xs uppercase tracking-[0.5em] text-white/60">
                Main Menu
              </div>
              <div className="space-y-3">
                {menuSections.map((section) => {
                  const isActive = section.id === activeSection
                  return (
                    <button
                      key={section.id}
                      type="button"
                      className={`w-full rounded-2xl border border-white/5 p-4 text-left transition-all duration-200 ${
                        isActive
                          ? 'bg-accent-cyan/15 text-white shadow-panel'
                          : 'bg-white/5 text-white/80 hover:bg-white/10'
                      }`}
                      onClick={() => setActiveSection(section.id)}
                    >
                      <p className="font-display text-lg tracking-wide">
                        {section.label}
                      </p>
                      <p className="text-sm text-white/70">{section.subtitle}</p>
                    </button>
                  )
                })}
              </div>
            </nav>

            <section className="space-y-6">
              {activeSection === 'home' ? (
                <>
                  <HomeTelemetryPanel
                    chartData={chartData}
                    telemetryStats={telemetryStats}
                    infoText={activeMeta?.info}
                  />
                  <CurrentStintPanel />
                </>
              ) : (
                <div className="rounded-3xl border border-white/5 bg-black/60 p-6 shadow-panel backdrop-blur-xl">
                  <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-display text-sm uppercase tracking-[0.6em] text-accent-cyan">
                        {activeMeta?.label}
                      </p>
                      <p className="text-sm text-white/70">{activeMeta?.subtitle}</p>
                    </div>
                    {activeMeta?.info ? (
                      <InfoBadge title={activeMeta.label} description={activeMeta.info} />
                    ) : null}
                  </div>
                  <div className="scanlines relative">
                    {renderActivePanel()}
                  </div>
                </div>
              )}
            </section>
          </main>

          <footer className="rounded-3xl border border-white/5 bg-black/40 p-4 text-xs uppercase tracking-[0.4em] text-white/60">
            Tools in rotation: PyTorch · Lightning · LangChain · FastAPI · Node.js · Vue/React · Terraform · K8s · Prometheus · Grafana · GitHub Actions · Jenkins · MLflow
          </footer>
        </div>
      </div>
      <ChatDock />
    </div>
  )
}

const tooltipFormatter: Formatter<number | string, string> = (value) => {
  const numericValue = typeof value === 'number' ? value : Number(value ?? 0)
  return [`${Math.round(numericValue).toLocaleString()} tokens`, '']
}

function HomeTelemetryPanel({
  chartData,
  telemetryStats,
  infoText,
}: {
  chartData: ChartPoint[]
  telemetryStats: TelemetrySummary
  infoText?: string
}) {
  return (
    <div className="rounded-3xl border border-white/5 bg-black/40 p-6 shadow-panel backdrop-blur-xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.8em] text-accent-cyan">
            Token Telemetry
          </p>
          <h2 className="text-2xl font-semibold">AI Usage Control Desk</h2>
          <p className="text-sm text-white/60">Real-time spend tracking across inference providers.</p>
        </div>
        <div className="flex items-center gap-3">
          {infoText ? <InfoBadge title="Home" description={infoText} /> : null}
          <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-lime" />
            Live
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <TelemetryStat label="Today" value={telemetryStats.today} />
        <TelemetryStat label="7 Day Stint" value={telemetryStats.sevenTotal} />
        <TelemetryStat
          label={
            telemetryStats.topChannel
              ? `${telemetryStats.topChannel.label} Focus`
              : 'Primary Channel'
          }
          value={telemetryStats.topChannel?.value ?? 0}
          accent={
            telemetryStats.topChannel
              ? telemetryChannels.find(
                  (c) => c.key === telemetryStats.topChannel?.key,
                )?.color
              : undefined
          }
        />
      </div>
      <div className="mt-6 h-64 w-full">
        <ResponsiveContainer>
          <LineChart data={chartData} margin={{ top: 12, right: 12, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
            <XAxis dataKey="label" stroke="rgba(255,255,255,0.6)" tickLine={false} />
            <YAxis
              stroke="rgba(255,255,255,0.6)"
              tickFormatter={(value) => `${Math.round(value / 1000)}k`}
              width={60}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#050711',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                color: '#fff',
              }}
              labelStyle={{ color: '#A4FF3F', fontWeight: 600 }}
              formatter={tooltipFormatter}
            />
            <Legend />
            {telemetryChannels.map((channel) => (
              <Line
                key={channel.key}
                type="monotone"
                dataKey={channel.key}
                stroke={channel.color}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const shiftingHorizonsRole =
  'Software Developer / MLOps Engineer - Shifting Horizons io, Helsinki, Finland.'
const shiftingHorizonsTimeline = 'June 2020 - Present'
const shiftingHorizonsHighlights = [
  'Led the ML engineering and full-stack delivery of an AI-based adult development scoring platform.',
  'Specialist Consultant for 2 parys of the project: June 2020- December 2021/August 2022-Present.',
  'Took startup from concept to prototype to market in <6 months.',
  'Designed and implemented the end-to-end architecture: Vue.js (UI), Node.js (backend), JavaScript/TypeScript, PyTorch (ML), Firebase/GCP (infrastructure), Docker, and GitHub Actions.',
  'Built reproducible training pipelines and model versioning flows using MLflow and PyTorch Lightning.',
  'Automated CI/CD and deployment pipelines, supporting model training, evaluation, and containerized inference APIs.',
  'Created a parallel AI validation system (“cross-reference” architecture) to test production predictions against live semantic scoring benchmarks.',
  'Developed an internal LeadershipGPT system combining LangChain, OpenAI fine-tuned models, and n8n automation for adaptive response generation and semantic reasoning.',
  'Integrated FastAPI and Node.js microservices with LLM-based agents (via LangChain) to orchestrate workflows across product modules and third-party APIs.',
  'Enabled real-time observability of inference metrics with Prometheus and Grafana for model and service monitoring.',
  'Contributed to successful ERDF (EU) funding by delivering a working ML product using advanced AI methods (transformers, semantic scoring, RLHF).',
]

function CurrentStintPanel() {
  return (
    <div className="rounded-3xl border border-white/5 bg-black/50 p-6 shadow-panel backdrop-blur-xl">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.5em] text-accent-lime">
            Current Stint
          </p>
          <h3 className="text-2xl font-semibold">Shifting Horizons · AI Platform</h3>
        </div>
        <InfoBadge
          title="Current Stint"
          description="Current Stint = active role. This card expands the present-day responsibilities, tech stack, and business impact in plain software engineering terms (the racing metaphor simply signals it is the primary ongoing engagement)."
        />
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="font-display text-lg text-white">{shiftingHorizonsRole}</p>
        <p className="text-sm text-white/70">{shiftingHorizonsTimeline}</p>
      </div>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-white/85">
        {shiftingHorizonsHighlights.map((line) => (
          <li key={line} className="flex gap-3">
            <span className="mt-1 h-2 w-2 rounded-full bg-accent-cyan" />
            <span className="flex-1">{line}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TelemetryStat({
  label,
  value,
  accent,
}: {
  label: string
  value: number
  accent?: string
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.4em] text-white/60">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold tracking-wide" style={{ color: accent ?? '#fff' }}>
        {Math.round(value).toLocaleString()}
      </p>
      <p className="text-[11px] uppercase tracking-[0.4em] text-white/40">Tokens</p>
    </div>
  )
}

function StartSessionPanel() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/5 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.5em] text-accent-cyan">
            Deploy Next Session
          </p>
          <h4 className="text-2xl font-semibold">Strategy Call / Tech Deep Dive</h4>
          <p className="mt-2 text-white/80">
            Pick a track: inference optimization, AI infra, workflows, or bespoke tooling. 30–60 min to chart the fastest lap.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <a
            className="glow-border rounded-2xl bg-accent-cyan/20 px-6 py-3 text-center font-display text-lg tracking-wide text-accent-cyan"
            href="mailto:hello@nicosystms.dev?subject=Book%20a%20new%20stint"
          >
            Book Pit Stop
          </a>
          <a
            className="rounded-2xl border border-white/20 px-6 py-3 text-center text-sm text-white/80"
            href="https://cal.com"
            target="_blank"
            rel="noreferrer"
          >
            Async Brief via Cal.com
          </a>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[{
          title: 'Inference Ops',
          detail: 'GPU fleet orchestration, model perf, latency budgets.',
        },
        {
          title: 'MLOps / DevOps',
          detail: 'CI/CD, Terraform, Jenkins, GitHub Actions, infra as code.',
        },
        {
          title: 'AI Product',
          detail: 'LangChain agents, Node/Vue frontends, telemetry loops.',
        }].map((item) => (
          <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">{item.title}</p>
            <p className="mt-2 text-sm text-white/85">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProfilePanel() {
  return (
    <div className="space-y-4">
      <h4 className="font-display text-2xl">Software Engineer / MLOps Lead</h4>
      <p className="text-white/80">
        Helsinki-based consultant blending race engineering discipline with AI systems design. Architected and shipped the LeadershipGPT & semantic scoring platform, delivered token-aware observability stacks, and tuned multi-cloud CI/CD runways for ML teams.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Power Unit</p>
          <p className="mt-1 text-sm text-white/80">PyTorch, Lightning, transformers, RLHF, MLflow, LangChain, custom eval rigs.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Chassis & Aero</p>
          <p className="mt-1 text-sm text-white/80">React, Vue, Node.js, FastAPI, real-time dashboards, telemetry UX, design systems.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Race Strategy</p>
          <p className="mt-1 text-sm text-white/80">CI/CD, Jenkins, GitHub Actions, Terraform, CloudFormation, Docker, K8s, Helm.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">Pit Wall Metrics</p>
          <p className="mt-1 text-sm text-white/80">Prometheus, Grafana, OpenTelemetry, ML observability, latency + drift tracking.</p>
        </div>
      </div>
    </div>
  )
}

function EngineeringLogPanel() {
  const logs = [
    {
      id: 'shifting-horizons',
      title: 'Software Developer / MLOps Engineer - Shifting Horizons io, Helsinki, Finland.',
      timeline: 'June 2020 - Present',
      paragraphs: [
        'Led the ML engineering and full-stack delivery of an AI-based adult development scoring platform.',
        'Specialist Consultant for 2 parys of the project: June 2020- December 2021/August 2022-Present.',
        'Took startup from concept to prototype to market in <6 months.',
        'Designed and implemented the end-to-end architecture: Vue.js (UI), Node.js (backend), JavaScript/TypeScript, PyTorch (ML), Firebase/GCP (infrastructure), Docker, and GitHub Actions.',
        'Built reproducible training pipelines and model versioning flows using MLflow and PyTorch Lightning.',
        'Automated CI/CD and deployment pipelines, supporting model training, evaluation, and containerized inference APIs.',
        'Created a parallel AI validation system (“cross-reference” architecture) to test production predictions against live semantic scoring benchmarks.',
        'Developed an internal LeadershipGPT system combining LangChain, OpenAI fine-tuned models, and n8n automation for adaptive response generation and semantic reasoning.',
        'Integrated FastAPI and Node.js microservices with LLM-based agents (via LangChain) to orchestrate workflows across product modules and third-party APIs.',
        'Enabled real-time observability of inference metrics with Prometheus and Grafana for model and service monitoring. Contributed to successful ERDF (EU) funding by delivering a working ML product using advanced AI methods (transformers, semantic scoring, RLHF).',
      ],
    },
    {
      id: 'cujo-ai',
      title: 'DevOps Engineer (Junior) - Cujo AI, Helsinki, Finland.',
      timeline: 'September 2024 - April 2025',
      paragraphs: [
        'Contributed to infrastructure automation, CI/CD pipeline operations, DevOps  Engineer general tasks and responsibilities.',
        'IaC with Terraform & CloudFormation, managed multi-environment AWS stacks. CI/CD pipelines with Jenkins & AWS CodeArtifact.',
        'Monitoring with Prometheus + Grafana. Implemented observability dashboards with Grafana for CPU, memory, and application latency, enabling real-time scaling decisions.',
        'Tuned CI/CD pipelines to improve container startup times and deployment reproducibility across staging and production environments.',
        'Automated ECS (Fargate) deployments of containerized microservices using Terraform, integrating CI pipelines with Jenkins and ECR.',
        'Built and maintained HPA (Horizontal Pod Autoscaler) in EKS to scale latency-sensitive threat scoring services from 2 to 10 replicas using Prometheus metrics.',
        'Tools: AWS, Bash, Jenkins, Grafana, Docker, Kubernetes, TypeScript. Cursor, AWS Q.',
      ],
    },
    {
      id: 'cloudwalk',
      title: 'Software Engineer - CloudWalk io, Sao Paulo, remote.',
      timeline: 'January 2022 - July 2022',
      paragraphs: [
        '(Contractor) Developed and maintained frontend systems for B2B fintech products.',
        'Maintained and modernized key UI components in React and TypeScript, with a focus onaccessibility and performance.',
        'Supported the migration of frontend architecture toward modular components and reusable hooks.',
        'Created CI workflows and documentation standards in GitHub + confluence, reducing onboarding friction and improving deployment stability.',
        'Stack: React, TypeScript, Node.js, Cypress, GCP, GitHub Actions, REST APIs, microservices.',
      ],
    },
    {
      id: 'altfield',
      title: 'RPA & Jr Blockchain Dev - Altfield, Stockholm, Sweden.',
      timeline: 'November 2018 - June 2020',
      paragraphs: [
        'Part of the team that led the development of intelligent automation solutions and early blockchain technology integrations for one of Europe’s pioneering digital asset service providers.',
        'The organization was among the first to enable retail and corporate clients to buy and sell cryptocurrencies (established 2011) and later evolved into a national market leader in transaction monitoring and regulatory compliance for digital finance.',
        'My role combined process automation, software engineering, and operational risk management.',
        'Helped the company reduce operational bottlenecks, strengthen compliance operations, and prepare its infrastructure and processes for larger scaling efforts and new international regulatory requirements.',
      ],
    },
  ]

  return (
    <div className="space-y-4">
      {logs.map((log) => (
        <div key={log.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6">
          <div className="flex items-start gap-3">
            <span className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-accent-cyan" aria-hidden />
            <div className="flex-1 space-y-3">
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <p className="font-display text-lg text-white">{log.title}</p>
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">{log.timeline}</p>
              </div>
              <div className="space-y-3 text-sm leading-7 text-white/85">
                {log.paragraphs.map((para) => (
                  <p key={para} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
function GaragePanel() {
  const systems = [
    {
      title: 'Inference Tooling',
      items: ['PyTorch', 'Lightning', 'LangChain', 'OpenAI fine-tuning', 'MLflow'],
    },
    {
      title: 'Trackside Ops',
      items: ['Terraform', 'CloudFormation', 'Kubernetes / EKS', 'Docker', 'GitHub Actions', 'Jenkins'],
    },
    {
      title: 'Dashboards & HUD',
      items: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Custom AI telemetry overlays'],
    },
    {
      title: 'Garage Apps',
      items: ['React / Next.js', 'Vue / Nuxt', 'Node.js', 'FastAPI', 'TypeScript'],
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {systems.map((system) => (
        <div key={system.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">{system.title}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {system.items.map((item) => (
              <span key={item} className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white/80">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProjectsPanel() {
  const projects = [
    {
      name: 'LeadershipGPT',
      class: 'AI Coaching Platform',
      details: 'LangChain + fine-tuned OpenAI models delivering adaptive leadership feedback with telemetry validation.',
    },
    {
      name: 'Inference Validation Rig',
      class: 'Cross-reference Architecture',
      details: 'Parallel AI scoring harness comparing live predictions vs semantic benchmarks for reliability.',
    },
    {
      name: 'Threat Scoring Ops',
      class: 'DevOps / Infra',
      details: 'ECS/EKS autoscaling with Prometheus-driven HPA, container cold-start tuning, reproducible pipelines.',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {projects.map((project) => (
        <div key={project.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">{project.class}</p>
          <p className="mt-1 font-display text-lg">{project.name}</p>
          <p className="mt-2 text-sm text-white/80">{project.details}</p>
        </div>
      ))}
    </div>
  )
}

function ContactPanel() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Pit Radio</p>
        <p className="mt-1 text-sm text-white/80">hello@nicosystms.dev</p>
        <p className="text-sm text-white/80">+358 · on request</p>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">Availability</p>
        <p className="text-sm text-white/80">Taking select racing-grade software engagements + AI infra retainers.</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">Channels</p>
        <div className="mt-2 flex flex-wrap gap-2 text-sm text-white/85">
          {[{ label: 'LinkedIn', url: 'https://linkedin.com' }, { label: 'GitHub', url: 'https://github.com' }, { label: 'Twitter', url: 'https://x.com' }].map((link) => (
            <a key={link.label} className="rounded-full border border-white/20 px-3 py-1 text-white/80 transition hover:bg-white/10" href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
        <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/40">Response</p>
        <p className="text-sm text-white/80">Typically within 24h · include telemetry snapshots / project targets.</p>
      </div>
    </div>
  )
}

export default App
