import { SectionHeading } from '../ui/SectionHeading'

const tickets = [
  { table: '04', status: 'Preparing', items: 'Cedar salmon, burrata', tone: 'text-terracotta' },
  { table: '12', status: 'Placed', items: 'Cauliflower, two sweets', tone: 'text-gold' },
  { table: '07', status: 'Ready', items: 'House tasting · 3 covers', tone: 'text-sage' },
]

export function ProductPreview() {
  return (
    <section className="bg-espresso py-20 text-cream sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <SectionHeading
          tone="dark"
          eyebrow="Staff board"
          title="Tickets arrive the moment the table sends them."
          body="Accept, cook, walk, complete. Waiter calls sit beside the pass so the floor never hunts for a hand-raise."
        />
        <div className="rounded-[2rem] border border-white/10 bg-ink p-5 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-cream/70">Tonight · The Cedar Room</p>
            <span className="rounded-full bg-gold/15 px-3 py-1 text-[11px] text-gold-soft">3 live tickets</span>
          </div>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <article key={ticket.table} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl text-cream">Table {ticket.table}</p>
                  <p className={`text-xs tracking-[0.18em] uppercase ${ticket.tone}`}>{ticket.status}</p>
                </div>
                <p className="mt-2 text-sm text-cream/55">{ticket.items}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
