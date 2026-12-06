import { type FormEvent, useState } from 'react'
import { useWorkspace } from '../../context/WorkspaceContext'
import { usePageTitle } from '../../hooks/usePageTitle'
import { required } from '../../lib/validators'
import { Button } from '../../components/ui/Button'
import { Input, TextArea } from '../../components/ui/Input'

const empty = {
  name: '',
  description: '',
  price: '',
  category: 'Mains',
}

export function MenuPage() {
  usePageTitle('Menu')
  const { menu, addMenuItem, toggleMenuItem, removeMenuItem } = useWorkspace()
  const [values, setValues] = useState(empty)
  const [error, setError] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!required(values.name) || !required(values.price) || !required(values.category)) {
      setError('Name, category, and price are required.')
      return
    }
    addMenuItem({
      name: values.name.trim(),
      description: values.description.trim(),
      price: values.price.trim(),
      category: values.category.trim(),
      available: true,
    })
    setValues(empty)
    setError('')
  }

  return (
    <div className="px-5 py-8 sm:px-8 lg:px-10">
      <h1 className="font-display text-4xl text-ink">Menu</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Dishes you add here are the restaurant’s working menu. When the API is connected, the guest QR site will read
        this same list.
      </p>

      <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-[1.75rem] border border-line bg-paper p-6 lg:grid-cols-2">
        <Input label="Dish name" value={values.name} onChange={(e) => setValues((c) => ({ ...c, name: e.target.value }))} />
        <Input label="Category" value={values.category} onChange={(e) => setValues((c) => ({ ...c, category: e.target.value }))} />
        <Input label="Price" value={values.price} onChange={(e) => setValues((c) => ({ ...c, price: e.target.value }))} placeholder="18" />
        <div className="lg:col-span-2">
          <TextArea
            label="Description"
            value={values.description}
            onChange={(e) => setValues((c) => ({ ...c, description: e.target.value }))}
          />
        </div>
        {error ? <p className="text-sm text-terracotta lg:col-span-2">{error}</p> : null}
        <div className="lg:col-span-2">
          <Button type="submit">Add dish</Button>
        </div>
      </form>

      {menu.length === 0 ? (
        <div className="mt-8 rounded-[1.75rem] border border-dashed border-line bg-paper px-6 py-16 text-center">
          <p className="font-display text-2xl text-ink">The menu is empty.</p>
          <p className="mt-2 text-sm text-muted">Add the first dish guests should see after they scan the table.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {menu.map((item) => (
            <article key={item.id} className="flex flex-col gap-4 rounded-[1.5rem] border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.18em] text-muted uppercase">{item.category}</p>
                <h2 className="mt-1 font-display text-2xl text-ink">{item.name}</h2>
                <p className="mt-1 text-sm text-muted">{item.description || 'No description yet.'}</p>
                <p className="mt-2 text-sm font-medium text-ink">${item.price}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant={item.available ? 'dark' : 'outline'} size="sm" onClick={() => toggleMenuItem(item.id)}>
                  {item.available ? 'Available' : '86’d'}
                </Button>
                <Button variant="outline" size="sm" onClick={() => removeMenuItem(item.id)}>
                  Remove
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
