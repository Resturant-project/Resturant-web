import { testimonials } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <SectionHeading
          eyebrow="Design principles"
          title="Hospitality software should feel like the room it serves."
          body="These are the constraints Dineora is built on — not invented reviews."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-[1.75rem] border border-line bg-paper p-7">
              <p className="font-display text-xl leading-snug text-ink">“{item.quote}”</p>
              <footer className="mt-6">
                <p className="text-sm font-medium text-ink">{item.name}</p>
                <p className="text-xs text-muted">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
