import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BadgeProps = {
  children: ReactNode
  tone?: 'gold' | 'cream' | 'sage'
  className?: string
}

export function Badge({ children, tone = 'gold', className }: BadgeProps) {
  const tones = {
    gold: 'border-gold/30 bg-gold/10 text-gold-soft',
    cream: 'border-line bg-cream text-ink/70',
    sage: 'border-sage/20 bg-sage/10 text-sage',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.22em] uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
