import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/layout/BrandMark'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useWorkspace } from '../context/WorkspaceContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { isEmail, minLength } from '../lib/validators'
import type { LoginValues } from '../types'

const empty: LoginValues = { email: '', password: '', remember: false }

export function LoginPage() {
  usePageTitle('Log in')
  const navigate = useNavigate()
  const { signIn } = useWorkspace()
  const [values, setValues] = useState<LoginValues>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof LoginValues, string>>>({})
  const [formError, setFormError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next: Partial<Record<keyof LoginValues, string>> = {}
    if (!isEmail(values.email)) next.email = 'Use the email on the restaurant workspace.'
    if (!minLength(values.password, 8)) next.password = 'Password must be at least 8 characters.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const result = signIn(values.email, values.password)
    if (result) {
      setFormError(result)
      return
    }
    navigate('/workspace', { replace: true })
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="grain relative hidden flex-col justify-between bg-ink p-10 text-cream lg:flex">
        <BrandMark tone="dark" />
        <div className="max-w-md space-y-4">
          <p className="text-xs tracking-[0.24em] text-gold-soft uppercase">Restaurant workspace</p>
          <h1 className="font-display text-5xl leading-tight">The floor is already moving.</h1>
          <p className="text-cream/60">
            Owners and staff sign in here. Guests never need this screen — they arrive from the table QR.
          </p>
        </div>
        <p className="text-sm text-cream/40">Login opens Dashboard, Orders, Menu, and Settings.</p>
      </aside>

      <main className="flex items-center bg-paper px-5 py-16 sm:px-10">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="lg:hidden">
            <BrandMark />
          </div>
          <div>
            <h2 className="font-display text-4xl text-ink">Welcome back</h2>
            <p className="mt-2 text-sm text-muted">Sign in to menus, tables, QR codes, and tonight’s tickets.</p>
          </div>

          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <Input
              label="Work email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setValues((c) => ({ ...c, email: e.target.value }))}
              error={errors.email}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={values.password}
              onChange={(e) => setValues((c) => ({ ...c, password: e.target.value }))}
              error={errors.password}
            />
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <input
                type="checkbox"
                checked={values.remember}
                onChange={(e) => setValues((c) => ({ ...c, remember: e.target.checked }))}
                className="h-4 w-4 rounded border-line"
              />
              Keep me signed in on this device
            </label>
            {formError ? <p className="text-sm text-terracotta">{formError}</p> : null}
            <Button type="submit" size="lg" fullWidth>
              Sign in
            </Button>
          </form>

          <p className="text-sm text-muted">
            New restaurant?{' '}
            <Link to="/signup" className="font-medium text-ink underline decoration-gold underline-offset-4">
              Create a workspace
            </Link>
          </p>
          <Link to="/" className="block text-sm text-muted hover:text-ink">
            ← Back to Dineora
          </Link>
        </div>
      </main>
    </div>
  )
}
