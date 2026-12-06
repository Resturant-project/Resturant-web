import { ArrowRight, Bell, ClipboardList, UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWorkspace } from '../../context/WorkspaceContext'
import { usePageTitle } from '../../hooks/usePageTitle'

export function DashboardPage() {
  usePageTitle('Dashboard')
  const { session, menu } = useWorkspace()
  const available = menu.filter((item) => item.available).length

  const stats = [
    { label: 'Orders today', value: '0', hint: 'Guest tickets land here live' },
    { label: 'Revenue today', value: '$0', hint: 'Totals from completed tickets' },
    { label: 'Menu items', value: String(menu.length), hint: `${available} available now` },
    { label: 'Waiter calls', value: '0', hint: 'Open floor requests' },
  ]

  return (
    <div className="px-5 py-8 sm:px-8 lg:px-10">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Tonight’s floor</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Welcome back, {session?.ownerName}.</h1>
      <p className="mt-2 max-w-2xl text-muted">
        {session?.restaurantName} is open as a workspace. Guests will order from a table QR. Staff will run tickets from
        Orders. Build the menu first.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-[1.5rem] border border-line bg-paper p-5">
            <p className="text-xs tracking-[0.18em] text-muted uppercase">{stat.label}</p>
            <p className="mt-3 font-display text-4xl text-ink">{stat.value}</p>
            <p className="mt-2 text-sm text-muted">{stat.hint}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Link to="/workspace/orders" className="rounded-[1.5rem] bg-ink p-6 text-cream">
          <ClipboardList className="text-gold" />
          <h2 className="mt-4 font-display text-2xl">Orders</h2>
          <p className="mt-2 text-sm text-cream/60">Incoming tickets, kitchen status, and table numbers.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-soft">
            Open board <ArrowRight size={16} />
          </span>
        </Link>
        <Link to="/workspace/menu" className="rounded-[1.5rem] border border-line bg-paper p-6">
          <UtensilsCrossed className="text-gold" />
          <h2 className="mt-4 font-display text-2xl text-ink">Menu</h2>
          <p className="mt-2 text-sm text-muted">Categories, prices, photos later, and 86 toggles.</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-ink">
            Edit dishes <ArrowRight size={16} />
          </span>
        </Link>
        <article className="rounded-[1.5rem] border border-line bg-paper p-6">
          <Bell className="text-gold" />
          <h2 className="mt-4 font-display text-2xl text-ink">Waiter calls</h2>
          <p className="mt-2 text-sm text-muted">No open requests. Table call buttons will appear here in real time.</p>
        </article>
      </div>

      <section className="mt-6 rounded-[1.5rem] border border-line bg-paper p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl text-ink">Recent orders</h2>
          <Link to="/workspace/orders" className="text-sm text-ink underline decoration-gold underline-offset-4">
            View all
          </Link>
        </div>
        <div className="mt-6 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <p className="font-display text-xl text-ink">The pass is quiet.</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            When a diner scans a table QR and sends a ticket, it will show here with table number, items, and status.
          </p>
        </div>
      </section>
    </div>
  )
}
