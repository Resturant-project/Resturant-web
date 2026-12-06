import { useState } from 'react'
import { usePageTitle } from '../../hooks/usePageTitle'
import { cn } from '../../lib/cn'
import { orderStatuses, type Order, type OrderStatus } from '../../types/workspace'

type Filter = OrderStatus | 'all'

export function OrdersPage() {
  usePageTitle('Orders')
  const [filter, setFilter] = useState<Filter>('all')
  const orders: Order[] = []
  const visible = filter === 'all' ? orders : orders.filter((order) => order.status === filter)

  return (
    <div className="px-5 py-8 sm:px-8 lg:px-10">
      <h1 className="font-display text-4xl text-ink">Orders</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Staff board for tonight. Accept, cook, walk, and close tickets without extra screens. Live updates will arrive
        from the guest browser via the API.
      </p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {orderStatuses.map((status) => (
          <button
            key={status.id}
            type="button"
            onClick={() => setFilter(status.id)}
            className={cn(
              'rounded-full px-4 py-2 text-sm whitespace-nowrap',
              filter === status.id ? 'bg-ink text-cream' : 'border border-line bg-paper text-ink/70',
            )}
          >
            {status.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-[1.75rem] border border-dashed border-line bg-paper px-6 py-20 text-center">
          <p className="font-display text-2xl text-ink">No tickets in this lane.</p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
            Guest orders bind to a restaurant and table on the server. This board stays empty until the first QR order
            is placed — nothing here is invented.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {visible.map((order) => (
            <article key={order.id} className="rounded-[1.5rem] border border-line bg-paper p-5">
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl text-ink">Table {order.table}</p>
                <p className="text-xs tracking-[0.18em] text-gold uppercase">{order.status}</p>
              </div>
              <p className="mt-2 text-sm text-muted">{order.items}</p>
              <p className="mt-3 text-sm text-ink">{order.total}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
