import { MarketingLayout } from '../components/layout/MarketingLayout'
import { CtaBanner } from '../components/home/CtaBanner'
import { SectionHeading } from '../components/ui/SectionHeading'
import { aboutValues, brand } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'

export function AboutPage() {
  usePageTitle('About')
  return (
    <MarketingLayout>
      <section className="grain bg-ink pt-32 pb-20 text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="About"
            title={`${brand.name} is the table operating system.`}
            body="We are building a multi-restaurant QR ordering platform that treats the guest browser as first-class software and the staff board as a tool, not a report."
          />
        </div>
      </section>
      <section className="bg-paper py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-display text-3xl text-ink">Why this exists</h2>
            <p className="leading-relaxed text-muted">
              Most restaurants still walk a notepad across a noisy room. Most “QR menus” are PDFs. Dineora is the
              space between: a real order, a real table, a live status, and a waiter call that the floor can close.
            </p>
            <p className="leading-relaxed text-muted">
              This is a SaaS product. Different restaurants sign up, brand their workspace, publish a menu, print
              table codes, and invite staff. Customers never install an app. Owners can run the same product on the
              web dashboard and the React Native companion.
            </p>
          </div>
          <div className="rounded-[2rem] bg-cream p-8">
            <p className="text-xs tracking-[0.22em] text-muted uppercase">This phase</p>
            <p className="mt-3 font-display text-2xl text-ink">
              Marketing, authentication screens, and the shared information architecture. Backend, live tickets, and
              dashboards follow.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          {aboutValues.map((value) => (
            <article key={value.title} className="rounded-[1.75rem] border border-line bg-paper p-7">
              <h3 className="font-display text-2xl text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{value.body}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </MarketingLayout>
  )
}
