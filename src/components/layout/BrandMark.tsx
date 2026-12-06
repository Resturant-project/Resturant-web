import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { brand } from '../../data/content'

type BrandMarkProps = {
  tone?: 'light' | 'dark'
  className?: string
}

export function BrandMark({ tone = 'light', className }: BrandMarkProps) {
  return (
    <Link to="/" className={cn('flex items-center gap-3', className)}>
      <span
        className={cn(
          'grid h-10 w-10 place-items-center rounded-2xl border font-display text-lg font-semibold',
          tone === 'dark'
            ? 'border-gold/40 bg-gold/15 text-gold-soft'
            : 'border-ink/10 bg-ink text-gold-soft',
        )}
      >
        {brand.mark}
      </span>
      <span className={cn('font-display text-xl tracking-tight', tone === 'dark' ? 'text-cream' : 'text-ink')}>
        {brand.name}
      </span>
    </Link>
  )
}
