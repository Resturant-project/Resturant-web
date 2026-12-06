import { CtaBanner } from '../components/home/CtaBanner'
import { MarketingLayout } from '../components/layout/MarketingLayout'
import { PricingCards } from '../components/pricing/PricingCards'
import { SectionHeading } from '../components/ui/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'

const questions = [
  {
    q: 'Can guests order without creating an account?',
    a: 'Yes. The table QR opens the restaurant menu in the browser. The order is attached to the restaurant and table, not a diner login.',
  },
  {
    q: 'Do web and mobile share the same backend?',
    a: 'Yes. This frontend phase is built so restaurant owners can sign in on the web or the companion app. Django REST Framework will serve both.',
  },
  {
    q: 'Can I run more than one restaurant?',
    a: 'House includes multiple workspaces. Each restaurant keeps its own menus, tables, staff, and tickets.',
  },
]

export function PricingPage() {
  usePageTitle('Pricing')
  return (
    <MarketingLayout>
      <section className="bg-cream pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Pay for the floor you actually run."
            body="Monthly plans. No guest-app tax. Upgrade when tables, staff, or locations outgrow the room."
          />
        </div>
      </section>
      <section className="bg-paper py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <PricingCards />
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          {questions.map((item) => (
            <article key={item.q} className="rounded-[1.5rem] bg-paper p-6">
              <h2 className="font-display text-xl text-ink">{item.q}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </MarketingLayout>
  )
}
