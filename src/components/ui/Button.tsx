import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

type Variant = 'gold' | 'dark' | 'ghost' | 'outline' | 'cream'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  to?: string
  href?: string
  fullWidth?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-soft shadow-[0_10px_30px_-12px_rgba(201,162,39,0.7)]',
  dark: 'bg-ink text-cream hover:bg-espresso',
  ghost: 'bg-transparent text-current hover:bg-white/10',
  outline: 'border border-current bg-transparent hover:bg-ink/5',
  cream: 'bg-cream text-ink hover:bg-paper',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-5 text-sm',
  lg: 'h-14 px-7 text-base',
}

export function Button({
  children,
  variant = 'gold',
  size = 'md',
  className,
  to,
  href,
  fullWidth,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition duration-200 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
