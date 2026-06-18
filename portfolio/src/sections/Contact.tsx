import { Linkedin, Mail, Twitter } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GradientHeading from '../components/GradientHeading'
import { GhostButton, PillButton } from '../components/Buttons'

const EMAIL = 'alfienqn23@gmail.com'

// ponytail: contact is a mailto only — no backend on Firebase Hosting.
// Upgrade path if a real submittable form is needed: Formspree or a
// Firebase Function with reCAPTCHA. Wire onClick handlers, not <form>.

export default function Contact() {
  return (
    <section id="contact" className="relative pt-16 pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl border hairline bg-bg-elev/60 backdrop-blur-md p-10 md:p-16 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 bg-grid-fade opacity-60 pointer-events-none"
            aria-hidden="true"
          />
          <FadeIn>
            <GradientHeading className="section-heading mb-6">
              Get in touch
            </GradientHeading>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-2xl mx-auto text-ink-muted leading-relaxed mb-10">
              Open to remote roles first. EU on-site can be agreed upon. Open
              to MLOps / DevOps, Full-Stack, and AI / ML Engineering
              positions.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <PillButton href={`mailto:${EMAIL}`}>
                <Mail size={14} />
                {EMAIL}
              </PillButton>
              <GhostButton
                href="https://www.linkedin.com/in/nicolasalmiron-devops/"
                external
              >
                <Linkedin size={14} />
                LinkedIn
              </GhostButton>
              <GhostButton href="https://twitter.com/almironico" external>
                <Twitter size={14} />
                X / Twitter
              </GhostButton>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
