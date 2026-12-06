import { Bell, LayoutDashboard, QrCode, Shield, UtensilsCrossed, Utensils } from 'lucide-react'
import { features } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

const icons = [Utensils, LayoutDashboard, Bell, QrCode, UtensilsCrossed, Shield]

export function FeatureGrid() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Platform"
          title="The same product for guests, staff, and owners."
          body="Web and mobile share this experience. One backend will serve both. Restaurant data stays isolated by design."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[index] ?? Shield
            return (
              <article key={feature.title} className="rounded-[1.75rem] border border-line bg-cream/60 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-gold-soft">
                  <Icon size={18} />
                </span>
                <h3 className="mt-5 font-display text-xl text-ink">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
