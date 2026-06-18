export type Experience = {
  slug: string
  title: string
  org: string
  link?: string
  location?: string
  period: string
  summary: string
  body: string
  logo?: string
  preview?: string
  category?: string
  featured?: boolean
}

export const EXPERIENCES: Experience[] = [
  {
    slug: 'shifting-horizons',
    title: 'Software Developer / MLOps Engineer',
    org: 'Shifting Horizons',
    link: 'https://shiftinghorizons.io',
    location: 'Helsinki',
    period: 'June 2020 to Present',
    category: 'AI Platform',
    featured: true,
    logo: 'https://shiftinghorizons.io/img/logo_sh_positive_wbg.png',
    summary:
      'Technical lead and principal engineer for an AI powered adult development and leadership assessment platform.',
    body:
      'Technical lead and principal engineer for an AI powered adult development and leadership assessment platform, co created with internationally recognized experts in organizational development. Owned the end to end architecture across frontend (Vue.js), backend (Node.js), ML (PyTorch), and infrastructure (Firebase/GCP, Docker, GitHub Actions). Built reproducible training pipelines and model versioning with MLflow and PyTorch Lightning, plus a parallel AI validation system that checks production predictions against live semantic scoring benchmarks. Developed an internal LeadershipGPT combining LangChain, fine tuned OpenAI models, and n8n automation, and integrated FastAPI and Node services with LLM agents to orchestrate workflows across product modules. Enabled real time observability with Prometheus and Grafana, and contributed to a successful ERDF (EU) funding award. Took the platform from concept to market in under six months and grew it into a multilingual product used by global organizations.',
  },
  {
    slug: 'amara',
    title: 'Developmental leadership work',
    org: 'Amara Collaboration',
    link: 'https://amara.fi',
    location: 'Helsinki',
    period: 'June 2020 to Present',
    category: 'Leadership / Research',
    featured: true,
    logo: '/amara_logo.png',
    summary:
      'Leadership development practice behind Shifting Horizons. GLP certified.',
    body:
      'The leadership development practice behind Shifting Horizons, focused on transformational leadership, action logic, and the Global Leadership Profile (GLP). Contributed to connecting AI supported leadership tooling with adult development science, including the ERDF funded self assessment work, and collaborated closely with practitioners across multidisciplinary, high stakes environments.',
  },
  {
    slug: 'cujo-ai',
    title: 'DevOps / SRE Engineer',
    org: 'Cujo AI',
    link: 'https://cujo.com/',
    location: 'Helsinki',
    period: 'September 2024 to April 2025',
    category: 'DevOps / SRE',
    summary:
      'DevOps and SRE on a large scale cybersecurity platform protecting millions of connected devices.',
    body:
      'Worked on a large scale cybersecurity platform protecting millions of connected devices across ISPs and enterprise networks. Automated and maintained multi environment cloud infrastructure with Terraform and CloudFormation, and built CI/CD pipelines across Jenkins, AWS CodeArtifact, and GitHub workflows. Implemented Prometheus and Grafana observability for metrics, alerting, and service health. Improved scalability of latency sensitive threat scoring services with a custom Horizontal Pod Autoscaler on Amazon EKS, automated ECS Fargate deployments, and optimized pipelines for faster container startup and reproducibility. Built production grade Grafana dashboards for CPU, memory, latency, and service health to support data driven scaling and incident response.',
  },
  {
    slug: 'cloudwalk',
    title: 'Software Engineer',
    org: 'CloudWalk',
    link: 'https://www.cloudwalk.io/',
    location: 'São Paulo (remote)',
    period: 'January 2022 to July 2022',
    category: 'Fintech / Frontend',
    preview: '/cloudwalk.png',
    summary:
      "Modernized customer facing fintech interfaces for one of Latin America's fastest growing fintechs.",
    body:
      "Contributed to modernizing digital products for one of Latin America's fastest growing fintech companies, supporting large scale merchant operations and high volume transaction flows. Led improvements to customer facing interfaces for stability, usability, and performance, and supported a transition to a modular, reusable frontend architecture. Designed CI workflows and documentation standards that shortened onboarding, and expanded automated test coverage so the team could ship with fewer regressions. Collaborated across backend, product, and infrastructure teams to coordinate delivery in distributed, microservice based environments.",
  },
  {
    slug: 'altfield',
    title: 'RPA & Blockchain Developer',
    org: 'Altfield',
    location: 'Stockholm',
    period: 'November 2018 to June 2020',
    category: 'RPA / Blockchain',
    summary:
      "Intelligent automation and early blockchain integrations for one of Europe's pioneering digital asset service providers.",
    body:
      "Part of the team building intelligent automation and early blockchain integrations for one of Europe's pioneering digital asset service providers. Designed and deployed enterprise grade RPA workflows in UiPath for KYC, onboarding, reconciliation, and multi system data validation. Supported a transaction risk assessment service using blockchain analytics, helping banks and regulated entities meet emerging European standards later aligned with MiCA. Worked across operations, compliance, and engineering to define risk rules and automation layers that ensured auditability and regulatory transparency.",
  },
  {
    slug: 'rcafi',
    title: 'Member',
    org: 'RCAFi (Red de Científicos Argentinos en Finlandia)',
    link: 'https://efinl.cancilleria.gob.ar/es/rcafi-red-de-cientificos-argentinos-en-finlandia',
    location: 'Helsinki',
    period: 'November 2020 to Present',
    category: 'Community',
    summary:
      'Information Technology and Telecommunications department of the Argentine scientists network in Finland.',
    body:
      'Member of the Network of Argentine Scientists in Finland, a non profit promoting scientific and technological links between Argentina and Finland. Part of the Information Technology and Telecommunications department, with the network coordinated through the Argentine Embassy in Finland.',
  },
]
