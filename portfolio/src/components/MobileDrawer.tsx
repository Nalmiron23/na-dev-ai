import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

type Props = {
  open: boolean
  onClose: () => void
  links: { label: string; href: string }[]
}

export default function MobileDrawer({ open, onClose, links }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-x-0 top-0 z-50 md:hidden glass border-b border-hairline"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display uppercase tracking-wide text-sm">
              Menu
            </span>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-full p-2 hover:bg-white/5"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="px-6 pb-10 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={onClose}
                className="font-display uppercase text-3xl text-ink hover:text-brand-cyan transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/nicolas_cv_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="font-display uppercase text-3xl text-ink hover:text-brand-cyan transition-colors"
            >
              cv
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="font-display uppercase text-3xl brand-gradient-text"
            >
              get in touch →
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
