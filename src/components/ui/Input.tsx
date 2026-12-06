import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type FieldProps = {
  label: string
  error?: string
  hint?: string
}

export function Input({
  label,
  error,
  hint,
  id,
  className,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const fieldId = id ?? props.name

  return (
    <label className="block space-y-2" htmlFor={fieldId}>
      <span className="text-sm font-medium text-ink/80">{label}</span>
      <input
        id={fieldId}
        className={cn(
          'h-12 w-full rounded-2xl border bg-paper px-4 text-ink outline-none transition',
          'placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20',
          error ? 'border-terracotta' : 'border-line',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-terracotta">{error}</span> : null}
      {hint && !error ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  )
}

export function TextArea({
  label,
  error,
  hint,
  id,
  className,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const fieldId = id ?? props.name

  return (
    <label className="block space-y-2" htmlFor={fieldId}>
      <span className="text-sm font-medium text-ink/80">{label}</span>
      <textarea
        id={fieldId}
        className={cn(
          'min-h-32 w-full rounded-2xl border bg-paper px-4 py-3 text-ink outline-none transition',
          'placeholder:text-muted/70 focus:border-gold focus:ring-2 focus:ring-gold/20',
          error ? 'border-terracotta' : 'border-line',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-terracotta">{error}</span> : null}
      {hint && !error ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  )
}
