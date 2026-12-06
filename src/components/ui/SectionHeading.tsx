import { cn } from '../../lib/cn'
import { Badge } from './Badge'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  body?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
  tone = 'light',
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl space-y-4', align === 'center' && 'mx-auto text-center')}>
      <Badge tone={tone === 'dark' ? 'gold' : 'cream'}>{eyebrow}</Badge>
      <h2
        className={cn(
          'font-display text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-5xl',
          tone === 'dark' ? 'text-cream' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {body ? (
        <p className={cn('text-base leading-relaxed sm:text-lg', tone === 'dark' ? 'text-gold-soft/80' : 'text-muted')}>
          {body}
        </p>
      ) : null}
    </div>
  )
}
