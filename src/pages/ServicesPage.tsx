import { MarketingLayout } from '../components/layout/MarketingLayout'
import { CtaBanner } from '../components/home/CtaBanner'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { services } from '../data/content'
import { usePageTitle } from '../hooks/usePageTitle'

export function ServicesPage() {
  usePageTitle('Services')
  return (
    <MarketingLayout>
      <section className="bg-cream pt-32 pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Services"
            title="One platform. Four operating surfaces."
            body="Guests, the floor, restaurant admins, and the SaaS layer all share the same restaurant record — never a copied spreadsheet."
          />
        </div>
      </section>
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.id} className="rounded-[1.85rem] border border-line bg-cream/50 p-8">
              <p className="font-display text-4xl text-gold">0{index + 1}</p>
              <h2 className="mt-4 font-display text-3xl text-ink">{service.title}</h2>
              <p className="mt-3 text-muted">{service.summary}</p>
              <ul className="mt-6 space-y-3">
                {service.details.map((detail) => (
                  <li key={detail} className="border-t border-line pt-3 text-sm text-ink/80">
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-6xl px-5 text-center sm:px-8">
          <Button to="/signup" size="lg">
            Start a restaurant workspace
          </Button>
        </div>
      </section>
      <CtaBanner />
    </MarketingLayout>
  )
}
