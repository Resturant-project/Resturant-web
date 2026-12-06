import { ArrowRight, QrCode } from 'lucide-react'
import { brand, stats } from '../../data/content'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { PhoneMock } from './PhoneMock'

export function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-36 lg:pb-24">
        <div className="space-y-8">
          <Badge>QR dining OS for restaurants</Badge>
          <div className="space-y-5">
            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-cream sm:text-6xl lg:text-[4.4rem]">
              {brand.tagline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-gold-soft/80 sm:text-lg">{brand.description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/signup" size="lg">
              Open a restaurant workspace
              <ArrowRight size={18} />
            </Button>
            <Button to="/services" variant="ghost" size="lg" className="border border-white/10">
              <QrCode size={18} />
              See the guest path
            </Button>
          </div>
          <dl className="grid grid-cols-2 gap-6 pt-4 sm:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label}>
                <dt className="font-display text-2xl text-gold-soft">{item.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-cream/55">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PhoneMock />
      </div>
    </section>
  )
}
