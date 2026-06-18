import { Github, Linkedin, Mail, Twitter } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t hairline mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3 items-center">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            className="rounded-md object-contain"
          />
          <div>
            <div className="font-display uppercase tracking-wide">
              Nico Almiron
            </div>
            <div className="text-xs text-ink-muted">
              Rovaniemi, Finland · © {year}
            </div>
          </div>
        </div>

        <div className="flex md:justify-center gap-5 text-ink-muted">
          <a
            href="https://www.linkedin.com/in/nicolasalmiron-devops/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-brand-cyan"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://twitter.com/almironico"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="hover:text-brand-cyan"
          >
            <Twitter size={18} />
          </a>
          <a
            href="mailto:alfienqn23@gmail.com"
            aria-label="Email"
            className="hover:text-brand-cyan"
          >
            <Mail size={18} />
          </a>
          <a
            href="https://github.com/Nalmiron23"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-brand-cyan"
          >
            <Github size={18} />
          </a>
        </div>

        <div className="text-xs text-ink-muted md:text-right">
          AI · ML · Motorsport
        </div>
      </div>
    </footer>
  )
}
