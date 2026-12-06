import { type FormEvent, useState } from 'react'
import { MarketingLayout } from '../components/layout/MarketingLayout'
import { Button } from '../components/ui/Button'
import { Input, TextArea } from '../components/ui/Input'
import { SectionHeading } from '../components/ui/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'
import { api } from '../lib/api'
import { isEmail, minLength, required } from '../lib/validators'
import type { ContactValues } from '../types'

const empty: ContactValues = { name: '', email: '', restaurant: '', message: '' }

export function ContactPage() {
  usePageTitle('Contact')
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<Partial<ContactValues>>({})
  const [submitted, setSubmitted] = useState(false)

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next: Partial<ContactValues> = {}
    if (!required(values.name)) next.name = 'Tell us who to reply to.'
    if (!isEmail(values.email)) next.email = 'Enter a valid email.'
    if (!required(values.restaurant)) next.restaurant = 'Add the restaurant or group name.'
    if (!minLength(values.message, 12)) next.message = 'Give us a little more context.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  return (
    <MarketingLayout>
      <section className="bg-cream pt-32 pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us about the room."
            body="House plans, onboarding, and product questions all land here. We will connect this form to the API in the backend phase."
          />
          <div className="rounded-[2rem] border border-line bg-paper p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-3 py-10 text-center">
                <p className="font-display text-3xl text-ink">Message ready.</p>
                <p className="text-sm text-muted">
                  This frontend is not sending mail yet. When the Django API is live, this same form posts to{' '}
                  {api.baseUrl}/contact/.
                </p>
                <Button onClick={() => { setSubmitted(false); setValues(empty) }}>Write another</Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={onSubmit} noValidate>
                <Input label="Name" name="name" value={values.name} onChange={(e) => update('name', e.target.value)} error={errors.name} />
                <Input label="Email" name="email" type="email" value={values.email} onChange={(e) => update('email', e.target.value)} error={errors.email} />
                <Input
                  label="Restaurant or group"
                  name="restaurant"
                  value={values.restaurant}
                  onChange={(e) => update('restaurant', e.target.value)}
                  error={errors.restaurant}
                />
                <TextArea
                  label="How can we help?"
                  name="message"
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  error={errors.message}
                />
                <Button type="submit" size="lg" fullWidth>
                  Send message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </MarketingLayout>
  )
}
