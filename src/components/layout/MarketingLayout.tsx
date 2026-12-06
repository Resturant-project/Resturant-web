import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

type MarketingLayoutProps = {
  children: ReactNode
  variant?: 'dark' | 'light'
}

export function MarketingLayout({ children, variant = 'light' }: MarketingLayoutProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar variant={variant} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
