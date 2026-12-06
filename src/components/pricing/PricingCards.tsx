import { Check } from 'lucide-react'
import { plans } from '../../data/content'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

export function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => (
        <article
          key={plan.id}
          className={cn(
            'flex flex-col rounded-[1.85rem] border p-7',
            plan.featured ? 'border-gold bg-ink text-cream shadow-2xl' : 'border-line bg-paper text-ink',
          )}
        >
          {plan.featured ? (
            <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">Most restaurants</p>
          ) : (
            <p className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">Plan</p>
          )}
          <h3 className="font-display text-3xl">{plan.name}</h3>
          <p className={cn('mt-2 text-sm', plan.featured ? 'text-cream/60' : 'text-muted')}>{plan.description}</p>
          <p className="mt-6 font-display text-5xl">
            {plan.price}
            <span className="text-lg">{plan.cadence}</span>
          </p>
          <ul className="mt-8 flex-1 space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <Check size={16} className={plan.featured ? 'mt-0.5 text-gold' : 'mt-0.5 text-sage'} />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button
              to={plan.id === 'house' ? '/contact' : '/signup'}
              variant={plan.featured ? 'gold' : 'dark'}
              fullWidth
            >
              {plan.cta}
            </Button>
          </div>
        </article>
      ))}
    </div>
  )
}
