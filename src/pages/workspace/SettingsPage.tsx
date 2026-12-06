import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useWorkspace } from '../../context/WorkspaceContext'
import { usePageTitle } from '../../hooks/usePageTitle'
import { isEmail, isPhone, required } from '../../lib/validators'

export function SettingsPage() {
  usePageTitle('Settings')
  const { session, updateProfile, signOut } = useWorkspace()
  const navigate = useNavigate()
  const [values, setValues] = useState({
    restaurantName: session?.restaurantName ?? '',
    ownerName: session?.ownerName ?? '',
    email: session?.email ?? '',
    phone: session?.phone ?? '',
    city: session?.city ?? '',
  })
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!required(values.restaurantName) || !required(values.ownerName) || !isEmail(values.email) || !isPhone(values.phone) || !required(values.city)) {
      setError('Complete every profile field with a valid email and phone.')
      setSaved(false)
      return
    }
    updateProfile(values)
    setError('')
    setSaved(true)
  }

  return (
    <div className="px-5 py-8 sm:px-8 lg:px-10">
      <h1 className="font-display text-4xl text-ink">Settings</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Restaurant profile for this workspace. Branding, staff invites, and table QR packs will attach here once the
        backend is live.
      </p>

      <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-4 rounded-[1.75rem] border border-line bg-paper p-6">
        <Input label="Restaurant name" value={values.restaurantName} onChange={(e) => setValues((c) => ({ ...c, restaurantName: e.target.value }))} />
        <Input label="Owner / manager" value={values.ownerName} onChange={(e) => setValues((c) => ({ ...c, ownerName: e.target.value }))} />
        <Input label="Work email" type="email" value={values.email} onChange={(e) => setValues((c) => ({ ...c, email: e.target.value }))} />
        <Input label="Phone" value={values.phone} onChange={(e) => setValues((c) => ({ ...c, phone: e.target.value }))} />
        <Input label="City" value={values.city} onChange={(e) => setValues((c) => ({ ...c, city: e.target.value }))} />
        {error ? <p className="text-sm text-terracotta">{error}</p> : null}
        {saved ? <p className="text-sm text-sage">Profile saved on this device.</p> : null}
        <Button type="submit">Save profile</Button>
      </form>

      <div className="mt-6 max-w-xl rounded-[1.5rem] border border-line bg-paper p-6">
        <h2 className="font-display text-2xl text-ink">Session</h2>
        <p className="mt-2 text-sm text-muted">Log out of this restaurant workspace on this browser.</p>
        <Button
          className="mt-4"
          variant="outline"
          onClick={() => {
            signOut()
            navigate('/')
          }}
        >
          Log out
        </Button>
      </div>
    </div>
  )
}
