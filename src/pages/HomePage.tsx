import { CtaBanner } from '../components/home/CtaBanner'
import { FeatureGrid } from '../components/home/FeatureGrid'
import { Hero } from '../components/home/Hero'
import { HowItWorks } from '../components/home/HowItWorks'
import { ProductPreview } from '../components/home/ProductPreview'
import { Testimonials } from '../components/home/Testimonials'
import { MarketingLayout } from '../components/layout/MarketingLayout'
import { PricingCards } from '../components/pricing/PricingCards'
import { SectionHeading } from '../components/ui/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'

export function HomePage() {
  usePageTitle('Home')
  return (
    <MarketingLayout variant="dark">
      <Hero />
      <HowItWorks />
      <FeatureGrid />
      <ProductPreview />
      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans for a single room or a house of many."
            body="Start with one restaurant. Add tables, staff, and locations as the floor grows."
          />
          <PricingCards />
        </div>
      </section>
      <Testimonials />
      <CtaBanner />
    </MarketingLayout>
  )
}
