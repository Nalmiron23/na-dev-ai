import { useEffect, useState } from 'react'
import { Download, Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GhostButton, PillButton } from './Buttons'
import MobileDrawer from './MobileDrawer'

const LINKS = [
  { label: 'work', href: '/#work' },
  { label: 'experience', href: '/experience' },
  { label: 'writing', href: '/#writing' },
  { label: 'contact', href: '/#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-40 pointer-events-none h-24 bg-gradient-to-b from-bg-base/80 to-transparent"
        aria-hidden="true"
      />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="glass rounded-2xl flex items-center justify-between gap-6 px-6 py-2.5">
            <nav className="hidden md:flex items-center gap-8 font-display uppercase text-xs tracking-[0.25em] font-medium text-ink-muted">
              {LINKS.map((l) =>
                l.href.startsWith('/#') ? (
                  <a
                    key={l.href}
                    href={l.href}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.href}
                    to={l.href}
                    className="hover:text-brand-cyan transition-colors"
                  >
                    {l.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="md:hidden" aria-hidden="true" />

            <div className="flex items-center justify-end gap-2">
              <GhostButton
                href="/nicolas_cv_2026.pdf"
                external
                className="hidden sm:inline-flex"
              >
                <Download size={14} />
                <span>CV</span>
              </GhostButton>
              <PillButton
                href="#contact"
                className="hidden md:inline-flex"
              >
                Get in touch →
              </PillButton>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="md:hidden rounded-full p-2 hover:bg-white/5"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileDrawer open={open} onClose={() => setOpen(false)} links={LINKS} />
    </>
  )
}
