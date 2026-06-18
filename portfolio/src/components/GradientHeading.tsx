import type { ElementType, ReactNode } from 'react'

type Props = {
  as?: ElementType
  children: ReactNode
  className?: string
}

export default function GradientHeading({
  as: Tag = 'h2',
  children,
  className = '',
}: Props) {
  return (
    <Tag
      className={`font-display font-bold uppercase brand-gradient-text ${className}`}
    >
      {children}
    </Tag>
  )
}
