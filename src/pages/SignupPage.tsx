import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/layout/BrandMark'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useWorkspace } from '../context/WorkspaceContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { isEmail, isPhone, minLength, required } from '../lib/validators'
import type { SignupValues } from '../types'

const empty: SignupValues = {
  restaurantName: '',
  ownerName: '',
  email: '',
  phone: '',
  city: '',
  password: '',
  confirmPassword: '',
}

export function SignupPage() {
  usePageTitle('Sign up')
  const navigate = useNavigate()
  const { signUp } = useWorkspace()
  const [values, setValues] = useState<SignupValues>(empty)
  const [errors, setErrors] = useState<Partial<SignupValues>>({})

  function update<K extends keyof SignupValues>(field: K, value: SignupValues[K]) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next: Partial<SignupValues> = {}
    if (!required(values.restaurantName)) next.restaurantName = 'Name the restaurant guests will see.'
    if (!required(values.ownerName)) next.ownerName = 'Add the owner or manager name.'
    if (!isEmail(values.email)) next.email = 'Enter a valid work email.'
    if (!isPhone(values.phone)) next.phone = 'Enter a reachable phone number.'
    if (!required(values.city)) next.city = 'Which city is the room in?'
    if (!minLength(values.password, 8)) next.password = 'Use at least 8 characters.'
    if (values.confirmPassword !== values.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      signUp(values)
      navigate('/workspace', { replace: true })
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="grain relative hidden flex-col justify-between bg-espresso p-10 text-cream lg:flex">
        <BrandMark tone="dark" />
        <div className="max-w-md space-y-5">
          <p className="text-xs tracking-[0.24em] text-gold-soft uppercase">SaaS onboarding</p>
          <h1 className="font-display text-5xl leading-tight">Your restaurant gets its own isolated workspace.</h1>
          <ul className="space-y-3 text-sm text-cream/65">
            <li>Menus, tables, and QR codes stay inside this restaurant.</li>
            <li>Staff join later with roles — they do not share owner credentials.</li>
            <li>Guests will scan a table code. They never sign up here.</li>
          </ul>
        </div>
        <p className="text-sm text-cream/40">After signup you land in the restaurant dashboard.</p>
      </aside>

      <main className="flex items-center bg-paper px-5 py-16 sm:px-10">
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="lg:hidden">
            <BrandMark />
          </div>
          <div>
            <h2 className="font-display text-4xl text-ink">Open a workspace</h2>
            <p className="mt-2 text-sm text-muted">Restaurant signup. Staff accounts are invited after the room exists.</p>
          </div>

          <form className="space-y-4" onSubmit={onSubmit} noValidate>
            <Input label="Restaurant name" name="restaurantName" value={values.restaurantName} onChange={(e) => update('restaurantName', e.target.value)} error={errors.restaurantName} />
            <Input label="Owner / manager" name="ownerName" value={values.ownerName} onChange={(e) => update('ownerName', e.target.value)} error={errors.ownerName} />
            <Input label="Work email" name="email" type="email" value={values.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
            <Input label="Phone" name="phone" value={values.phone} onChange={(e) => update('phone', e.target.value)} error={errors.phone} />
            <Input label="City" name="city" value={values.city} onChange={(e) => update('city', e.target.value)} error={errors.city} />
            <Input label="Password" name="password" type="password" value={values.password} onChange={(e) => update('password', e.target.value)} error={errors.password} />
            <Input label="Confirm password" name="confirmPassword" type="password" value={values.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} error={errors.confirmPassword} />
            <Button type="submit" size="lg" fullWidth>
              Create restaurant
            </Button>
          </form>

          <p className="text-sm text-muted">
            Already operating?{' '}
            <Link to="/login" className="font-medium text-ink underline decoration-gold underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
