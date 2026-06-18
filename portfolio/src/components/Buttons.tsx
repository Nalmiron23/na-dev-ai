import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'pill' | 'ghost'

const BASE =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-200 select-none'

const VARIANTS: Record<Variant, string> = {
  pill: 'bg-brand-gradient text-bg-base shadow-glow hover:shadow-[0_0_80px_rgba(34,211,238,0.35)] hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'glass text-ink hover:border-brand-cyan/60 hover:text-brand-cyan',
}

function cls(v: Variant, extra?: string) {
  return `${BASE} ${VARIANTS[v]} ${extra ?? ''}`
}

type AnchorProps = {
  href: string
  external?: boolean
  children: ReactNode
  className?: string
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'children' | 'className'
>

type ButtonProps = {
  children: ReactNode
  className?: string
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className'
>

function asAnchor(v: Variant, { href, external, children, className, ...rest }: AnchorProps) {
  return (
    <a
      href={href}
      className={cls(v, className)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...rest}
    >
      {children}
    </a>
  )
}

function asButton(v: Variant, { children, className, ...rest }: ButtonProps) {
  return (
    <button className={cls(v, className)} {...rest}>
      {children}
    </button>
  )
}

export function PillButton(props: AnchorProps | ButtonProps) {
  return 'href' in props
    ? asAnchor('pill', props)
    : asButton('pill', props)
}

export function GhostButton(props: AnchorProps | ButtonProps) {
  return 'href' in props
    ? asAnchor('ghost', props)
    : asButton('ghost', props)
}
