import { steps } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function HowItWorks() {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From a printed square to a live ticket."
          body="The guest never installs anything. The restaurant never wonders which table spoke."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="rounded-[1.75rem] border border-line bg-paper p-7">
              <p className="font-display text-4xl text-gold">{step.number}</p>
              <h3 className="mt-5 font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
